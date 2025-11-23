import { Info, Pencil } from 'lucide-react';
import { useParams } from 'react-router';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Button } from '@/components/ui/button';
import { useGetMemberDetails } from '@/features/members/api/queries/profile/use-get-member-details';
import { EditPrimaryPositionForm } from '@/features/members/components/member-details/manage-positions/edit-primary-position';
import { EditSecondaryPositionsForm } from '@/features/members/components/member-details/manage-positions/edit-secondary-positions';
import { BlockMemberForm } from '@/features/members/components/member-details/member-profile/block-member-form';
import { DeleteMember } from '@/features/members/components/member-details/member-profile/delete-member';
import { MemberLocationForm } from '@/features/members/components/member-details/member-profile/member-location-form';
import { UnblockMemberForm } from '@/features/members/components/member-details/member-profile/unblock-member-form';
import { VerifyMember } from '@/features/members/components/member-details/member-profile/verify-member-form';
import { useFormatMemberProfile } from '@/features/members/hooks';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import { formatDateToString } from '@/utils/format-date';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

export const MemberProfileRoute = () => {
  const { permissions } = usePermissionsData();

  const hasMemberWritePermission = permissions?.member?.member_profile?.write;
  const hasMemberPositionWriteOrDeletePermission =
    permissions?.member?.member_position?.write ||
    permissions?.member?.member_position?.delete;

  const { memberId } = useParams<{ memberId: string }>();

  const { data: memberDetails } = useGetMemberDetails({
    memberId: memberId || '',
  });

  const {
    isMemberBlocked,
    canVerifyMember,
    canDeleteMember,
    isMemberUnderAge,
    memberFullName,
    primaryPosition,
    secondaryPositions,
  } = useFormatMemberProfile({ memberDetails });

  const formatedBirthDate = formatDateToString({
    date: new Date(memberDetails?.birth_date as string),
    formatOption: 'MM/dd/yyyy',
  });

  return (
    <ContentLayout className="mt-2">
      <div className="border-b pb-6 flex flex-col gap-y-4">
        {canVerifyMember && (
          <WithContentPolicyGuard
            isPolicyValid={permissions?.member?.verify?.write}
          >
            <VerifyMember
              memberId={memberDetails?.id as number}
              memberName={memberFullName}
              triggerButton={
                <button
                  type="button"
                  className="flex items-center gap-x-2 outline-none w-fit"
                >
                  <p className="font-semibold text-warning">
                    Member is not verified. <span>Verify member</span>
                  </p>
                  <Pencil strokeWidth={2} className="size-4 text-warning" />
                </button>
              }
            />
          </WithContentPolicyGuard>
        )}
        <div className="flex flex-col items-start font-semibold gap-y-3">
          {isMemberUnderAge && (
            <div className="flex items-center gap-x-2 rounded-md bg-warning-foreground p-3 w-fit">
              <Info className="size-6 text-warning" strokeWidth={1.5} />
              <p className="font-lexend text-warning">
                Member is under 18 years
              </p>
            </div>
          )}
          <p className="font-semibold">
            Birthdate: <span className="font-normal">{formatedBirthDate}</span>
          </p>

          <MemberLocationForm
            zipCode={memberDetails?.zip as string}
            country={memberDetails?.country as string}
            memberId={memberDetails?.id as number}
            triggerButton={
              <button
                type="button"
                className="flex items-center gap-x-2 outline-none w-fit"
                disabled={!hasMemberWritePermission}
              >
                <p className="font-semibold">
                  ZipCode:{' '}
                  <span className="font-normal">
                    {memberDetails?.zip && memberDetails?.country
                      ? `${memberDetails?.zip} (${memberDetails?.country})`
                      : 'Add Zipcode'}
                  </span>
                </p>
                {hasMemberWritePermission && (
                  <div>
                    <Pencil strokeWidth={1.5} className="size-4" />
                  </div>
                )}
              </button>
            }
          />
        </div>
      </div>

      <WithContentPolicyGuard
        isPolicyValid={permissions?.member?.member_position?.read}
      >
        <div className="flex gap-x-12 sm:gap-x-36 border-b">
          <div className="flex flex-col justify-between items-start gap-y-2 mb-6 pt-6">
            <p className="font-semibold mb-2">Positions management</p>
            <EditPrimaryPositionForm
              primaryPositionId={primaryPosition?.id as number}
              memberId={memberDetails?.id as number}
              triggerButton={
                <button
                  type="button"
                  className="flex items-center gap-x-2 outline-none w-fit"
                  disabled={!permissions?.member?.member_position?.write}
                >
                  <p className="font-semibold">
                    Primary position:{' '}
                    <span className="font-normal">{primaryPosition?.name}</span>
                  </p>
                  {permissions?.member?.member_position?.write && (
                    <Pencil strokeWidth={1.5} className="size-4" />
                  )}
                </button>
              }
            />

            <EditSecondaryPositionsForm
              positions={secondaryPositions?.positions ?? []}
              memberId={memberDetails?.id as number}
              triggerButton={
                <button
                  type="button"
                  className="flex items-center gap-x-2 outline-none w-fit text-left"
                  disabled={!hasMemberPositionWriteOrDeletePermission}
                >
                  <p className="font-semibold">
                    Secondary positions:{' '}
                    {!!secondaryPositions?.names?.length ? (
                      <span className="font-normal">
                        {secondaryPositions.names.join(', ')}
                      </span>
                    ) : (
                      <span className="font-normal text-muted-foreground">
                        Add secondary position
                      </span>
                    )}
                  </p>
                  {hasMemberPositionWriteOrDeletePermission && (
                    <Pencil strokeWidth={1.5} className="size-4 shrink-0" />
                  )}
                </button>
              }
            />
          </div>
        </div>
      </WithContentPolicyGuard>
      <div className="flex gap-x-12 sm:gap-x-36 border-b">
        <div className="flex flex-col justify-between items-start gap-y-2 mb-6 pt-6">
          <p className="font-semibold mb-2">Member contact</p>
          <p className="font-semibold">
            Phone:{' '}
            <span className="font-normal">
              {removeLeadingOneFromPhone(memberDetails?.phone || '')}
            </span>
          </p>

          <p className="font-semibold">
            Email: <span className="font-normal">{memberDetails?.email}</span>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-x-2 mb-6 pt-6 pb-6">
        {isMemberBlocked ? (
          <WithContentPolicyGuard
            isPolicyValid={permissions?.member?.block_member?.write}
          >
            <UnblockMemberForm
              formTitle={`Unblock ${memberFullName}`}
              memberId={memberDetails?.id as number}
              triggerButton={<Button className="w-fit">Unblock member</Button>}
            />
          </WithContentPolicyGuard>
        ) : (
          <WithContentPolicyGuard
            isPolicyValid={permissions?.member?.unblock_member?.write}
          >
            <BlockMemberForm
              formTitle={`Block ${memberFullName}`}
              memberId={memberDetails?.id as number}
              triggerButton={
                <Button variant="destructive" className="w-fit">
                  Block member
                </Button>
              }
            />
          </WithContentPolicyGuard>
        )}
        {canDeleteMember && (
          <WithContentPolicyGuard
            isPolicyValid={permissions?.member?.member_profile?.delete}
          >
            <DeleteMember
              memberName={memberFullName}
              memberId={memberDetails?.id as number}
              triggerButton={
                <Button variant="destructive" className="w-fit">
                  Delete member
                </Button>
              }
            />
          </WithContentPolicyGuard>
        )}
      </div>
    </ContentLayout>
  );
};
