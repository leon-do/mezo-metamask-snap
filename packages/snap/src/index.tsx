import type { OnCronjobHandler } from '@metamask/snaps-sdk';
import { Text } from '@metamask/snaps-sdk/jsx';

// https://docs.metamask.io/snaps/features/cron-jobs/#2-implement-a-cron-job-handler
export const onCronjob: OnCronjobHandler = async ({ request }) => {
  // https://docs.metamask.io/snaps/features/data-storage/#use-unencrypted-storage
  const data = (await snap.request({
    method: 'snap_manageState',
    params: {
      operation: 'get',
      encrypted: false,
    },
  })) || { id: 1 };

  await snap.request({
    method: 'snap_notify',
    params: {
      type: 'inApp',
      message: `message-here-${data.id}`,
      title: 'Mezo',
      content: <Text> </Text>,
      footerLink: {
        text: 'Visit the directory',
        href: 'https://snaps.metamask.io',
      },
    },
  });

  // update state
  await snap.request({
    method: 'snap_manageState',
    params: {
      operation: 'update',
      newState: { id: Number(data.id) + 1 },
      encrypted: false,
    },
  });
};
