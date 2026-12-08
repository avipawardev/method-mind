/** The page the student edits. style.css and script.js are the other two files. */
export function htmlDocument(body: string): string {
  const inner = body.trim();
  if (/<!doctype/i.test(inner) || /<html[\s>]/i.test(inner)) return inner;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  ${inner}
  <script src="script.js"></script>
</body>
</html>
`;
}
