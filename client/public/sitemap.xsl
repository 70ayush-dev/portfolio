<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Sitemap — ayush404.in</title>
        <link rel="icon" href="/favicon.ico?v=2" sizes="16x16 32x32 48x48"/>
        <link rel="icon" type="image/png" href="/favicon.png?v=2" sizes="96x96"/>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" sizes="any"/>
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" sizes="360x360"/>
        <meta name="theme-color" content="#F7F5EF"/>
        <style>
          body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#f7f5ef;color:#172126}
          main{max-width:920px;margin:0 auto;padding:48px 20px 64px}
          h1{font-size:clamp(28px,5vw,44px);margin:0 0 8px;letter-spacing:-.02em}
          h1 .dot{color:#2349c6}
          p{color:#4b5560;line-height:1.6}
          .count{display:inline-block;background:#172126;color:#f7f5ef;border-radius:999px;padding:4px 14px;font-size:14px;margin:8px 0 24px}
          table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #e3ded2;border-radius:14px;overflow:hidden}
          th,td{text-align:left;padding:12px 16px;border-bottom:1px solid #eee9db;vertical-align:top;word-break:break-all}
          th{background:#172126;color:#f7f5ef;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
          tr:last-child td{border-bottom:0}
          a{color:#2349c6;text-decoration:none}
          a:hover{text-decoration:underline}
          .alt{display:inline-block;margin:2px 6px 2px 0;background:#eef1fb;color:#2349c6;border-radius:999px;padding:2px 10px;font-size:12px}
          footer{margin-top:24px;font-size:14px;color:#4b5560}
          @media (max-width:640px){th:nth-child(2),td:nth-child(2){display:none}}
        </style>
      </head>
      <body>
        <main>
          <h1>ayush404<span class="dot">.</span> sitemap</h1>
          <p>Every indexable page on <a href="https://ayush404.in/">ayush404.in</a> — TYPO3 &amp; PHP development by Ayush Singh, in English and Deutsch. This page is a human-readable view of <a href="/sitemap.xml">sitemap.xml</a> for search engines.</p>
          <span class="count"><xsl:value-of select="count(s:urlset/s:url)"/> URLs</span>
          <table>
            <thead><tr><th>URL</th><th>Language versions</th></tr></thead>
            <tbody>
              <xsl:for-each select="s:urlset/s:url">
                <tr>
                  <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td>
                    <xsl:for-each select="xhtml:link">
                      <a class="alt" href="{@href}"><xsl:value-of select="@hreflang"/></a>
                    </xsl:for-each>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
          <footer>Generated automatically at build time · <a href="/">ayush404.in</a> · <a href="/lab/typo3-crm-integration/">TYPO3 CRM Integration guide</a></footer>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
