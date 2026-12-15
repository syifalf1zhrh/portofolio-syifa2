export function cmsAuthHtml(
  kind: "success" | "error",
  payload: Record<string, unknown>,
  statusText: string,
) {
  const raw = `authorization:github:${kind}:${JSON.stringify(payload)}`;
  const message = JSON.stringify(raw).replace(/</g, "\\u003c");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>GitHub authorization</title>
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 2rem; text-align: center">
    <p id="status">${statusText}</p>
    <script>
      (function () {
        var message = ${message};
        var opener = window.opener;
        var status = document.getElementById("status");

        if (!opener) {
          status.textContent = "You can close this window.";
          return;
        }

        function finish(origin) {
          opener.postMessage(message, origin);
          window.close();
        }

        window.addEventListener("message", function (event) {
          if (event.source !== opener) return;
          if (event.origin !== window.location.origin) return;
          if (event.data === "authorizing:github") {
            finish(event.origin);
          }
        });

        opener.postMessage("authorizing:github", "*");
      })();
    </script>
  </body>
</html>`;
}
