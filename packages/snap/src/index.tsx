import type { OnHomePageHandler, OnInstallHandler } from '@metamask/snaps-sdk';
import {
  Box,
  Heading,
  Text,
  Button,
  Address,
  Banner,
  Link,
} from '@metamask/snaps-sdk/jsx';

// https://docs.metamask.io/snaps/reference/entry-points/#onhomepage
export const onHomePage: OnHomePageHandler = async () => {
  return {
    content: (
      <Box>
        <Heading>Heading</Heading>
        <Text>Text</Text>
        <Address address="0x000000000000000000000000000000000000dEaD" />
        <Banner title="Important Update" severity="info">
          <Link href="https://docs.metamask.io">Learn more</Link>
        </Banner>
        <Button name="log-button">Log Button</Button>
      </Box>
    ),
  };
};
