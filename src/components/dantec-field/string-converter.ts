export function string_to_boolean(data: string) {
  const true_strings = ["true", "True", "1"];
  const false_strings = ["false", "False", "0"];
  if (true_strings.includes(data)) {
    return true;
  } else if (false_strings.includes(data)) {
    return false;
  } else {
    throw Error("String is not an acceptable boolean.");
  }
}
