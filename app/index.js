import { Text } from "react-native";
import { __assign } from "tslib";

// TypeScript emits imports like this one when a library is compiled with
// `importHelpers` (AWS Amplify's core does since 6.19.2).
export default function Index() {
  const value = __assign({}, { works: true });
  return <Text>{JSON.stringify(value)}</Text>;
}
