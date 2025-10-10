import type {
  OnHomePageHandler,
  OnUserInputHandler,
} from '@metamask/snaps-sdk';
import {
  Box,
  Heading,
  Text,
  Button,
  Address,
  Banner,
  Link,
  Divider,
} from '@metamask/snaps-sdk/jsx';

// https://docs.metamask.io/snaps/reference/entry-points/#onhomepage
export const onHomePage: OnHomePageHandler = async () => {
  return {
    content: (
      <Box>
        <Heading>Account</Heading>
        <Address address={await getAddress()} />
        <Text>Text</Text>
        <Button type="submit" name="my-button">
          Button
        </Button>
        <Divider />
      </Box>
    ),
  };
};

// https://docs.metamask.io/snaps/features/custom-ui/dialogs/#display-a-prompt-dialog
export const onUserInput: OnUserInputHandler = async ({ id, event }) => {
  if (event.name == 'my-button') {
    await snap.request({
      method: 'snap_updateInterface',
      params: {
        id,
        ui: (
          <Box>
            <Heading>Account</Heading>
            <Address address={await getAddress()} />
            <Text>Text</Text>
            <Button type="submit" name="my-button">
              Button
            </Button>
            <Banner title="View Transaction" severity="info">
              <Link href="https://docs.metamask.io">
                Explorer {Math.random().toString()}
              </Link>
            </Banner>
            <Divider />
          </Box>
        ),
      },
    });
  }
};

// https://docs.metamask.io/snaps/learn/about-snaps/apis#snap-requests
async function getAddress(): Promise<`0x${string}`> {
  const addresses = (await ethereum.request({
    method: 'eth_requestAccounts',
  })) as string[] | undefined;

  const address =
    addresses && addresses.length
      ? (addresses[0] as `0x${string}`)
      : '0x0000000000000000000000000000000000000000';

  return address;
}
