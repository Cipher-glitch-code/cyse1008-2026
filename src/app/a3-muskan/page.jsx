"use client";

import Link from "@mui/material/Link";
import Button from "@mui/material/Button";
import { RouterLink } from "src/routes/components";

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Assignment 3: My New Page</h1>

      <p>
        <strong>URL:</strong> /a3-muskan
      </p>

      <p>
        <strong>File:</strong> src/app/a3-muskan/page.jsx
      </p>

      <Link component={RouterLink} href="/">
        Back to Home
      </Link>

      <br /><br />

      <Button
        variant="contained"
        component={RouterLink}
        href="/dashboard"
      >
        Go to Dashboard
      </Button>
    </main>
  );
}
