import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  XAxis,
  type LabelProps,
} from 'recharts';

import { ChartContainer, type ChartConfig } from '@/components/ui/chart';
import { convertUppercaseToCapitalize } from '@/utils/common';

type ShiftStatsChartContentProps = {
  chartData: {
    status: string;
    value: number;
    percentage: string;
    color: string;
  }[];
};

const chartConfig = {
  value: {
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig;

const formatStatusLabel = (status: string): string => {
  const formatted = convertUppercaseToCapitalize(status);
  if (formatted.length > 9) {
    const words = formatted.split(' ');
    if (words.length > 1) {
      const midPoint = Math.ceil(words.length / 2);
      const firstLine = words.slice(0, midPoint).join(' ');
      const secondLine = words.slice(midPoint).join(' ');
      return `${firstLine}\n${secondLine}`;
    }
  }
  return formatted;
};

export const ShiftStatsChartContent = ({
  chartData,
}: ShiftStatsChartContentProps) => {
  return (
    <ChartContainer config={chartConfig}>
      <BarChart
        accessibilityLayer
        data={chartData}
        margin={{
          top: 20,
          bottom: 18,
        }}
        maxBarSize={60}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="status"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          interval={0}
          tick={(props) => {
            const { x, y, payload } = props;
            const formattedLabel = formatStatusLabel(payload.value);
            const lines = formattedLabel.split('\n');
            const lineHeight = 18;
            const startY = lines.length > 1 ? -lineHeight / 2 : 0;

            return (
              <g transform={`translate(${x},${y})`}>
                {lines.map((line, index) => (
                  <text
                    key={index}
                    x={0}
                    y={startY + index * lineHeight + 16}
                    textAnchor="middle"
                    fill="hsl(var(--foreground))"
                    fontSize="0.90rem"
                    fontFamily="Lexend Deca, sans-serif"
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          }}
        />
        <Bar dataKey="value" radius={8}>
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
          <LabelList
            position="top"
            offset={12}
            className="fill-foreground"
            fontSize={12}
            content={(props: LabelProps) => {
              const { value, index, x, y, width } = props;
              if (
                typeof value === 'number' &&
                typeof index === 'number' &&
                typeof x === 'number' &&
                typeof y === 'number' &&
                chartData[index]
              ) {
                const percentage = chartData[index].percentage;

                const centerX = typeof width === 'number' ? x + width / 2 : x;
                return (
                  <text
                    x={centerX}
                    y={y - 10}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="0.85rem"
                  >
                    <tspan
                      fill="hsl(var(--foreground))"
                      fontWeight={700}
                      className="font-bold"
                    >
                      {value}
                    </tspan>
                    <tspan
                      fill="hsl(var(--foreground))"
                      fontWeight={400}
                      className="font-normal"
                    >
                      {' (' + percentage + '%)'}
                    </tspan>
                  </text>
                );
              }
              return null;
            }}
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
};
