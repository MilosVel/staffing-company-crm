import { Button } from '@/components/ui/button';

export function OutletActionButtonsSection() {
  return (
    <div className="py-6 gap-3 flex flex-wrap">
      <Button variant="outline" type="button">
        Agent relevant comments
      </Button>
      <Button variant="outline" type="button">
        What they require from member
      </Button>
      <Button variant="outline" type="button">
        Other outlet characteristics
      </Button>
    </div>
  );
}
