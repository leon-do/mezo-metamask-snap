import type { OnCronjobHandler } from '@metamask/snaps-sdk';
import { Text } from '@metamask/snaps-sdk/jsx';

// https://docs.metamask.io/snaps/features/cron-jobs/#2-implement-a-cron-job-handler
export const onCronjob: OnCronjobHandler = async ({ request }) => {

  // https://github.com/MetaMask/snaps/blob/main/packages/examples/packages/network-access/src/index.ts#L25
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${Math.floor(Math.random() * 100)}`).then(res => res.json());

  // https://docs.metamask.io/snaps/features/data-storage/#use-unencrypted-storage
  const state = (await snap.request({
    method: 'snap_manageState',
    params: {
      operation: 'get',
      encrypted: false,
    },
  })) || { id: 1 };

  // if old state then return

  // https://docs.metamask.io/snaps/features/notifications/#expanded-view
  await snap.request({
    method: 'snap_notify',
    params: {
      type: 'inApp',
      message: response.title,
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
      newState: { id: response.id },
      encrypted: false,
    },
  });
};
