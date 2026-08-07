export const sqlmap = {
  name: 'SQLMap',
  description: 'SQL injection tool',
  category: 'exploitation',
  options: [
    // === Target Options (Mutually Exclusive - Only one target specification method) ===
    { id: 'direct', label: 'Direct DB Connection (-d)', flag: '-d', input: true, placeholder: 'mysql://user:pass@host/db', group: 'target-method' },
    { id: 'logfile', label: 'Burp/WebScarab Log (-l)', flag: '-l', input: true, placeholder: '/path/to/burp.log', group: 'target-method' },
    { id: 'bulkfile', label: 'Multiple Targets (-m)', flag: '-m', input: true, placeholder: '/path/to/targets.txt', group: 'target-method' },
    { id: 'requestfile', label: 'HTTP Request File (-r)', flag: '-r', input: true, placeholder: '/path/to/request.txt', group: 'target-method' },
    { id: 'googledork', label: 'Google Dork (-g)', flag: '-g', input: true, placeholder: 'inurl:".php?id="', group: 'target-method' },
    { id: 'configfile', label: 'Config File (-c)', flag: '-c', input: true, placeholder: '/path/to/sqlmap.conf' },

    // === Request: Headers & Auth ===
    { id: 'user-agent', label: 'User Agent (-A)', flag: '-A', input: true, placeholder: 'Mozilla/5.0...', group: 'user-agent' },
    { id: 'random-agent', label: 'Random User Agent (--random-agent)', flag: '--random-agent', group: 'user-agent' },
    { id: 'mobile', label: 'Mobile User Agent (--mobile)', flag: '--mobile', group: 'user-agent' },
    { id: 'header', label: 'Extra Header (-H)', flag: '-H', input: true, placeholder: 'X-Forwarded-For: 127.0.0.1' },
    { id: 'headers', label: 'Extra Headers (--headers)', flag: '--headers', input: true, placeholder: 'Accept-Language: en\nETag: 123' },
    { id: 'host', label: 'HTTP Host (--host)', flag: '--host', input: true, placeholder: 'www.target.com' },
    { id: 'referer', label: 'HTTP Referer (--referer)', flag: '--referer', input: true, placeholder: 'http://example.com' },
    { id: 'auth-type', label: 'Auth Type (--auth-type)', flag: '--auth-type', input: true, placeholder: 'Basic,Digest,NTLM,PKI' },
    { id: 'auth-cred', label: 'Auth Credentials (--auth-cred)', flag: '--auth-cred', input: true, placeholder: 'user:password' },

    // === Request: Data & Cookies ===
    { id: 'method', label: 'HTTP Method (--method)', flag: '--method', input: true, placeholder: 'PUT,DELETE' },
    { id: 'data', label: 'POST Data (--data)', flag: '--data', input: true, placeholder: 'id=1&name=test' },
    { id: 'cookie', label: 'Cookie (--cookie)', flag: '--cookie', input: true, placeholder: 'PHPSESSID=abc123' },
    { id: 'live-cookies', label: 'Live Cookies (--live-cookies)', flag: '--live-cookies', input: true, placeholder: '/path/to/cookies.txt' },
    { id: 'load-cookies', label: 'Load Cookies (--load-cookies)', flag: '--load-cookies', input: true, placeholder: '/path/to/netscape.txt' },
    { id: 'drop-set-cookie', label: 'Drop Set-Cookie (--drop-set-cookie)', flag: '--drop-set-cookie' },

    // === Request: Proxy & Tor ===
    { id: 'proxy', label: 'Proxy (--proxy)', flag: '--proxy', input: true, placeholder: 'http://127.0.0.1:8080' },
    { id: 'proxy-cred', label: 'Proxy Credentials (--proxy-cred)', flag: '--proxy-cred', input: true, placeholder: 'user:password' },
    { id: 'proxy-file', label: 'Proxy List (--proxy-file)', flag: '--proxy-file', input: true, placeholder: '/path/to/proxies.txt' },
    { id: 'tor', label: 'Use Tor (--tor)', flag: '--tor' },
    { id: 'tor-port', label: 'Tor Port (--tor-port)', flag: '--tor-port', input: true, placeholder: '9050' },
    { id: 'tor-type', label: 'Tor Type (--tor-type)', flag: '--tor-type', input: true, placeholder: 'HTTP,SOCKS4,SOCKS5' },
    { id: 'check-tor', label: 'Check Tor (--check-tor)', flag: '--check-tor' },
    { id: 'ignore-proxy', label: 'Ignore System Proxy (--ignore-proxy)', flag: '--ignore-proxy' },

    // === Request: Connection Options ===
    { id: 'delay', label: 'Delay (--delay)', flag: '--delay', input: true, placeholder: '0' },
    { id: 'timeout', label: 'Timeout (--timeout)', flag: '--timeout', input: true, placeholder: '30' },
    { id: 'retries', label: 'Retries (--retries)', flag: '--retries', input: true, placeholder: '3' },
    { id: 'randomize', label: 'Randomize Parameter (--randomize)', flag: '--randomize', input: true, placeholder: 'id,name' },
    { id: 'skip-urlencode', label: 'Skip URL Encode (--skip-urlencode)', flag: '--skip-urlencode' },
    { id: 'force-ssl', label: 'Force SSL (--force-ssl)', flag: '--force-ssl' },
    { id: 'chunked', label: 'Chunked Transfer (--chunked)', flag: '--chunked' },
    { id: 'hpp', label: 'HTTP Parameter Pollution (--hpp)', flag: '--hpp' },
    { id: 'ignore-redirects', label: 'Ignore Redirects (--ignore-redirects)', flag: '--ignore-redirects' },
    { id: 'ignore-timeouts', label: 'Ignore Timeouts (--ignore-timeouts)', flag: '--ignore-timeouts' },
    { id: 'ignore-code', label: 'Ignore HTTP Code (--ignore-code)', flag: '--ignore-code', input: true, placeholder: '401' },

    // === Request: CSRF Protection ===
    { id: 'csrf-token', label: 'CSRF Token (--csrf-token)', flag: '--csrf-token', input: true, placeholder: 'csrf_token' },
    { id: 'csrf-url', label: 'CSRF URL (--csrf-url)', flag: '--csrf-url', input: true, placeholder: 'http://example.com/token' },
    { id: 'csrf-method', label: 'CSRF Method (--csrf-method)', flag: '--csrf-method', input: true, placeholder: 'GET,POST' },

    // === Optimization ===
    { id: 'optimize', label: 'All Optimizations (-o)', flag: '-o' },
    { id: 'predict-output', label: 'Predict Output (--predict-output)', flag: '--predict-output' },
    { id: 'no-keep-alive', label: 'Disable Keep Alive (--no-keep-alive)', flag: '--no-keep-alive' },
    { id: 'null-connection', label: 'Null Connection (--null-connection)', flag: '--null-connection' },
    { id: 'threads', label: 'Threads (--threads)', flag: '--threads', input: true, placeholder: '10' },

    // === Injection ===
    { id: 'testparameter', label: 'Test Parameter (-p)', flag: '-p', input: true, placeholder: 'id,name' },
    { id: 'skip', label: 'Skip Parameter (--skip)', flag: '--skip', input: true, placeholder: 'user,session' },
    { id: 'skip-static', label: 'Skip Static (--skip-static)', flag: '--skip-static' },
    { id: 'param-exclude', label: 'Param Exclude Regex (--param-exclude)', flag: '--param-exclude', input: true, placeholder: 'session.*' },
    { id: 'dbms', label: 'Force DBMS (--dbms)', flag: '--dbms', input: true, placeholder: 'MySQL,MSSQL,Oracle,PostgreSQL' },
    { id: 'os', label: 'Force OS (--os)', flag: '--os', input: true, placeholder: 'Linux,Windows' },
    { id: 'invalid-bignum', label: 'Invalid Bignum (--invalid-bignum)', flag: '--invalid-bignum', group: 'invalidation-method' },
    { id: 'invalid-logical', label: 'Invalid Logical (--invalid-logical)', flag: '--invalid-logical', group: 'invalidation-method' },
    { id: 'invalid-string', label: 'Invalid String (--invalid-string)', flag: '--invalid-string', group: 'invalidation-method' },
    { id: 'no-cast', label: 'No Cast (--no-cast)', flag: '--no-cast' },
    { id: 'no-escape', label: 'No Escape (--no-escape)', flag: '--no-escape' },
    { id: 'prefix', label: 'Injection Prefix (--prefix)', flag: '--prefix', input: true, placeholder: '")' },
    { id: 'suffix', label: 'Injection Suffix (--suffix)', flag: '--suffix', input: true, placeholder: 'AND ("x"="x' },

    // === Detection ===
    { id: 'level', label: 'Level (--level)', flag: '--level', input: true, placeholder: '1-5 (default: 1)' },
    { id: 'risk', label: 'Risk (--risk)', flag: '--risk', input: true, placeholder: '1-3 (default: 1)' },
    { id: 'string', label: 'String to Match (--string)', flag: '--string', input: true, placeholder: 'success' },
    { id: 'not-string', label: 'String Not to Match (--not-string)', flag: '--not-string', input: true, placeholder: 'error' },
    { id: 'regexp', label: 'Regexp to Match (--regexp)', flag: '--regexp', input: true, placeholder: 'user.*found' },
    { id: 'code', label: 'HTTP Code to Match (--code)', flag: '--code', input: true, placeholder: '200' },
    { id: 'smart', label: 'Smart Detection (--smart)', flag: '--smart' },
    { id: 'text-only', label: 'Text Only Compare (--text-only)', flag: '--text-only', group: 'comparison-method' },
    { id: 'titles', label: 'Compare Titles (--titles)', flag: '--titles', group: 'comparison-method' },

    // === Techniques ===
    { id: 'technique', label: 'Techniques (--technique)', flag: '--technique', input: true, placeholder: 'BEUSTQ' },
    { id: 'time-sec', label: 'Time-Based Delay (--time-sec)', flag: '--time-sec', input: true, placeholder: '5' },
    { id: 'union-cols', label: 'Union Columns (--union-cols)', flag: '--union-cols', input: true, placeholder: '1-10' },
    { id: 'union-char', label: 'Union Character (--union-char)', flag: '--union-char', input: true, placeholder: 'NULL' },
    { id: 'union-from', label: 'Union FROM (--union-from)', flag: '--union-from', input: true, placeholder: 'users' },
    { id: 'dns-domain', label: 'DNS Domain (--dns-domain)', flag: '--dns-domain', input: true, placeholder: 'attacker.com' },
    { id: 'second-url', label: 'Second-Order URL (--second-url)', flag: '--second-url', input: true, placeholder: 'http://example.com/profile' },

    // === Fingerprint ===
    { id: 'fingerprint', label: 'Extensive Fingerprint (-f)', flag: '-f' },

    // === Enumeration: Basic ===
    { id: 'all', label: 'Retrieve Everything (-a)', flag: '-a' },
    { id: 'banner', label: 'DBMS Banner (-b)', flag: '-b' },
    { id: 'current-user', label: 'Current User (--current-user)', flag: '--current-user' },
    { id: 'current-db', label: 'Current DB (--current-db)', flag: '--current-db' },
    { id: 'hostname', label: 'Hostname (--hostname)', flag: '--hostname' },
    { id: 'is-dba', label: 'Is DBA (--is-dba)', flag: '--is-dba' },
    { id: 'users', label: 'Enumerate Users (--users)', flag: '--users' },
    { id: 'passwords', label: 'User Passwords (--passwords)', flag: '--passwords' },
    { id: 'privileges', label: 'User Privileges (--privileges)', flag: '--privileges' },
    { id: 'roles', label: 'User Roles (--roles)', flag: '--roles' },

    // === Enumeration: Database Structure ===
    { id: 'dbs', label: 'List Databases (--dbs)', flag: '--dbs' },
    { id: 'tables', label: 'List Tables (--tables)', flag: '--tables' },
    { id: 'columns', label: 'List Columns (--columns)', flag: '--columns' },
    { id: 'schema', label: 'Database Schema (--schema)', flag: '--schema' },
    { id: 'count', label: 'Count Entries (--count)', flag: '--count' },
    { id: 'dump', label: 'Dump Data (--dump)', flag: '--dump' },
    { id: 'dump-all', label: 'Dump All (--dump-all)', flag: '--dump-all', conflicts: ['dump'] },
    { id: 'search', label: 'Search (--search)', flag: '--search' },
    { id: 'comments', label: 'DBMS Comments (--comments)', flag: '--comments' },
    { id: 'statements', label: 'SQL Statements (--statements)', flag: '--statements' },

    // === Enumeration: Specific Target ===
    { id: 'db', label: 'Target Database (-D)', flag: '-D', input: true, placeholder: 'testdb' },
    { id: 'tbl', label: 'Target Table (-T)', flag: '-T', input: true, placeholder: 'users' },
    { id: 'col', label: 'Target Column (-C)', flag: '-C', input: true, placeholder: 'username,password' },
    { id: 'user', label: 'Target User (-U)', flag: '-U', input: true, placeholder: 'root' },
    { id: 'exclude-sysdbs', label: 'Exclude System DBs (--exclude-sysdbs)', flag: '--exclude-sysdbs' },
    { id: 'where', label: 'WHERE Condition (--where)', flag: '--where', input: true, placeholder: 'id>100' },
    { id: 'start', label: 'Start Entry (--start)', flag: '--start', input: true, placeholder: '1' },
    { id: 'stop', label: 'Stop Entry (--stop)', flag: '--stop', input: true, placeholder: '100' },

    // === Enumeration: SQL Shell (Mutually Exclusive) ===
    { id: 'sql-query', label: 'SQL Query (--sql-query)', flag: '--sql-query', input: true, placeholder: 'SELECT user()', group: 'sql-execution' },
    { id: 'sql-shell', label: 'SQL Shell (--sql-shell)', flag: '--sql-shell', group: 'sql-execution' },
    { id: 'sql-file', label: 'Execute SQL File (--sql-file)', flag: '--sql-file', input: true, placeholder: '/path/to/queries.sql', group: 'sql-execution' },

    // === Brute Force ===
    { id: 'common-tables', label: 'Common Tables (--common-tables)', flag: '--common-tables' },
    { id: 'common-columns', label: 'Common Columns (--common-columns)', flag: '--common-columns' },
    { id: 'common-files', label: 'Common Files (--common-files)', flag: '--common-files' },

    // === File System Access ===
    { id: 'file-read', label: 'Read File (--file-read)', flag: '--file-read', input: true, placeholder: '/etc/passwd' },
    { id: 'file-write', label: 'Write File (--file-write)', flag: '--file-write', input: true, placeholder: '/tmp/shell.php' },
    { id: 'file-dest', label: 'File Destination (--file-dest)', flag: '--file-dest', input: true, placeholder: '/var/www/html/shell.php' },

    // === OS Access (Some Mutually Exclusive) ===
    { id: 'os-cmd', label: 'OS Command (--os-cmd)', flag: '--os-cmd', input: true, placeholder: 'whoami', group: 'os-execution' },
    { id: 'os-shell', label: 'OS Shell (--os-shell)', flag: '--os-shell', group: 'os-execution' },
    { id: 'os-pwn', label: 'OS Pwn (--os-pwn)', flag: '--os-pwn', conflicts: ['os-cmd', 'os-shell'] },
    { id: 'os-smbrelay', label: 'SMB Relay (--os-smbrelay)', flag: '--os-smbrelay', conflicts: ['os-cmd', 'os-shell'] },
    { id: 'priv-esc', label: 'Privilege Escalation (--priv-esc)', flag: '--priv-esc' },

    // === Windows Registry (Mutually Exclusive Actions) ===
    { id: 'reg-read', label: 'Read Registry (--reg-read)', flag: '--reg-read', group: 'registry-action' },
    { id: 'reg-add', label: 'Add Registry (--reg-add)', flag: '--reg-add', group: 'registry-action' },
    { id: 'reg-del', label: 'Delete Registry (--reg-del)', flag: '--reg-del', group: 'registry-action' },
    { id: 'reg-key', label: 'Registry Key (--reg-key)', flag: '--reg-key', input: true, placeholder: 'HKLM\\Software\\...' },
    { id: 'reg-value', label: 'Registry Value (--reg-value)', flag: '--reg-value', input: true, placeholder: 'ValueName' },
    { id: 'reg-data', label: 'Registry Data (--reg-data)', flag: '--reg-data', input: true, placeholder: 'data' },

    // === General Options ===
    { id: 'batch', label: 'Batch Mode (--batch)', flag: '--batch' },
    { id: 'crawl', label: 'Crawl Depth (--crawl)', flag: '--crawl', input: true, placeholder: '2' },
    { id: 'crawl-exclude', label: 'Crawl Exclude (--crawl-exclude)', flag: '--crawl-exclude', input: true, placeholder: 'logout' },
    { id: 'forms', label: 'Parse Forms (--forms)', flag: '--forms' },
    { id: 'flush-session', label: 'Flush Session (--flush-session)', flag: '--flush-session', conflicts: ['fresh-queries'] },
    { id: 'fresh-queries', label: 'Fresh Queries (--fresh-queries)', flag: '--fresh-queries', conflicts: ['flush-session'] },
    { id: 'hex', label: 'Hex Conversion (--hex)', flag: '--hex' },
    { id: 'output-dir', label: 'Output Directory (--output-dir)', flag: '--output-dir', input: true, placeholder: '/path/to/output/' },
    { id: 'parse-errors', label: 'Parse Errors (--parse-errors)', flag: '--parse-errors' },
    { id: 'skip-waf', label: 'Skip WAF Detection (--skip-waf)', flag: '--skip-waf' },
    { id: 'check-internet', label: 'Check Internet (--check-internet)', flag: '--check-internet' },
    { id: 'cleanup', label: 'Cleanup (--cleanup)', flag: '--cleanup' },

    // === Output & Verbosity ===
    { id: 'verbose', label: 'Verbose (-v)', flag: '-v', input: true, placeholder: '1-6 (default: 1)' },
    { id: 'traffic-file', label: 'Traffic Log (-t)', flag: '-t', input: true, placeholder: '/path/to/traffic.log' },
    { id: 'session-file', label: 'Session File (-s)', flag: '-s', input: true, placeholder: '/path/to/session.sqlite' },
    { id: 'har', label: 'HAR Log (--har)', flag: '--har', input: true, placeholder: '/path/to/traffic.har' },

    // === Miscellaneous ===
    { id: 'beep', label: 'Beep on SQLi (--beep)', flag: '--beep' },
    { id: 'offline', label: 'Offline Mode (--offline)', flag: '--offline' },
    { id: 'wizard', label: 'Wizard Mode (--wizard)', flag: '--wizard' },
    { id: 'update', label: 'Update SQLMap (--update)', flag: '--update' },
  ],
  portField: false,
  outputFormats: [{ flag: '--output-dir', label: 'Output directory' }],

  // === TAMPER SCRIPTS (Organized by Database Type) ===
  tampers: {
    mysql: [
      { id: 'tamper-space2hash', label: 'space2hash', flag: 'space2hash', group: 'space-tamper', description: 'Replace space with # and newline' },
      { id: 'tamper-space2mysqldash', label: 'space2mysqldash', flag: 'space2mysqldash', group: 'space-tamper', description: 'Replace space with -- and newline' },
      { id: 'tamper-space2mysqlblank', label: 'space2mysqlblank', flag: 'space2mysqlblank', group: 'space-tamper', description: 'Replace space with valid blank chars' },
      { id: 'tamper-versionedkeywords', label: 'versionedkeywords', flag: 'versionedkeywords', group: 'versioned-tamper', description: 'Enclose keywords with MySQL version comment' },
      { id: 'tamper-versionedmorekeywords', label: 'versionedmorekeywords', flag: 'versionedmorekeywords', group: 'versioned-tamper', description: 'Enclose more keywords with MySQL version comment' },
      { id: 'tamper-halfversionedmorekeywords', label: 'halfversionedmorekeywords', flag: 'halfversionedmorekeywords', group: 'versioned-tamper', description: 'Half-versioned MySQL keywords' },
      { id: 'tamper-concat2concatws', label: 'concat2concatws', flag: 'concat2concatws', description: 'Replace CONCAT with CONCAT_WS' },
      { id: 'tamper-ifnull2ifisnull', label: 'ifnull2ifisnull', flag: 'ifnull2ifisnull', description: 'Replace IFNULL with IF(ISNULL())' },
      { id: 'tamper-ifnull2casewhenisnull', label: 'ifnull2casewhenisnull', flag: 'ifnull2casewhenisnull', description: 'Replace IFNULL with CASE WHEN ISNULL' },
      { id: 'tamper-if2case', label: 'if2case', flag: 'if2case', description: 'Replace IF with CASE WHEN' },
      { id: 'tamper-informationschemacomment', label: 'informationschemacomment', flag: 'informationschemacomment', description: 'Add comment to information_schema' },
      { id: 'tamper-schemasplit', label: 'schemasplit', flag: 'schemasplit', description: 'Split schema identifiers' },
    ],
    mssql: [
      { id: 'tamper-space2mssqlblank', label: 'space2mssqlblank', flag: 'space2mssqlblank', group: 'space-tamper', description: 'Replace space with MSSQL blank chars' },
      { id: 'tamper-space2mssqlhash', label: 'space2mssqlhash', flag: 'space2mssqlhash', group: 'space-tamper', description: 'Replace space with # and newline (MSSQL)' },
      { id: 'tamper-mssql-plus2concat', label: 'plus2concat', flag: 'plus2concat', description: 'Replace + with CONCAT' },
      { id: 'tamper-plus2fnconcat', label: 'plus2fnconcat', flag: 'plus2fnconcat', description: 'Replace + with {fn CONCAT()}' },
      { id: 'tamper-sp_password', label: 'sp_password', flag: 'sp_password', description: 'Append sp_password for MSSQL log evasion' },
      { id: 'tamper-sleep2getlock', label: 'sleep2getlock', flag: 'sleep2getlock', description: 'Replace SLEEP with GET_LOCK' },
    ],
    oracle: [
      { id: 'tamper-oracle-substring2leftright', label: 'substring2leftright', flag: 'substring2leftright', description: 'Replace SUBSTRING with LEFT/RIGHT' },
      { id: 'tamper-oracle-plus2concat', label: 'plus2concat', flag: 'plus2concat', description: 'Replace + with CONCAT' },
    ],
    postgresql: [
      { id: 'tamper-postgresql-substring2leftright', label: 'substring2leftright', flag: 'substring2leftright', description: 'Replace SUBSTRING with LEFT/RIGHT' },
      { id: 'tamper-postgresql-plus2concat', label: 'plus2concat', flag: 'plus2concat', description: 'Replace + with CONCAT' },
    ],
    generic: [
      // Union-based (mutually exclusive)
      { id: 'tamper-0eunion', label: '0eunion', flag: '0eunion', group: 'union-tamper', description: 'Add 0e prefix to UNION' },
      { id: 'tamper-dunion', label: 'dunion', flag: 'dunion', group: 'union-tamper', description: 'Dummy UNION technique' },
      { id: 'tamper-misunion', label: 'misunion', flag: 'misunion', group: 'union-tamper', description: 'Misspelled UNION' },
      { id: 'tamper-unionalltounion', label: 'unionalltounion', flag: 'unionalltounion', group: 'union-tamper', description: 'Replace UNION ALL with UNION' },

      // Quote/String Handling
      { id: 'tamper-apostrophemask', label: 'apostrophemask', flag: 'apostrophemask', description: 'Replace apostrophe with UTF-8 char' },
      { id: 'tamper-apostrophenullencode', label: 'apostrophenullencode', flag: 'apostrophenullencode', description: 'Replace apostrophe with null byte' },
      { id: 'tamper-escapequotes', label: 'escapequotes', flag: 'escapequotes', description: 'Slash escape quotes' },
      { id: 'tamper-unmagicquotes', label: 'unmagicquotes', flag: 'unmagicquotes', description: 'Remove magic_quotes' },

      // Character Encoding
      { id: 'tamper-base64encode', label: 'base64encode', flag: 'base64encode', description: 'Base64 encode payload' },
      { id: 'tamper-charencode', label: 'charencode', flag: 'charencode', description: 'URL-encode chars' },
      { id: 'tamper-chardoubleencode', label: 'chardoubleencode', flag: 'chardoubleencode', description: 'Double URL-encode chars' },
      { id: 'tamper-charunicodeencode', label: 'charunicodeencode', flag: 'charunicodeencode', description: 'Unicode-encode non-encoded chars' },
      { id: 'tamper-charunicodeescape', label: 'charunicodeescape', flag: 'charunicodeescape', description: 'Unicode-escape chars' },
      { id: 'tamper-hex2char', label: 'hex2char', flag: 'hex2char', description: 'Replace hex with char equivalents' },
      { id: 'tamper-hexentities', label: 'hexentities', flag: 'hexentities', description: 'HTML hex encode chars' },
      { id: 'tamper-htmlencode', label: 'htmlencode', flag: 'htmlencode', description: 'HTML encode chars' },
      { id: 'tamper-decentities', label: 'decentities', flag: 'decentities', description: 'HTML decimal encode chars' },
      { id: 'tamper-percentage', label: 'percentage', flag: 'percentage', description: 'Add % before each char' },
      { id: 'tamper-overlongutf8', label: 'overlongutf8', flag: 'overlongutf8', description: 'Overlong UTF-8 encode' },
      { id: 'tamper-overlongutf8more', label: 'overlongutf8more', flag: 'overlongutf8more', description: 'Overlong UTF-8 encode (more)' },

      // Case Modification (mutually exclusive)
      { id: 'tamper-lowercase', label: 'lowercase', flag: 'lowercase', group: 'case-tamper', description: 'Convert all to lowercase' },
      { id: 'tamper-uppercase', label: 'uppercase', flag: 'uppercase', group: 'case-tamper', description: 'Convert all to uppercase' },
      { id: 'tamper-randomcase', label: 'randomcase', flag: 'randomcase', group: 'case-tamper', description: 'Randomize character case' },

      // Space Replacement (mutually exclusive)
      { id: 'tamper-space2comment', label: 'space2comment', flag: 'space2comment', group: 'space-tamper', description: 'Replace space with /**/' },
      { id: 'tamper-space2dash', label: 'space2dash', flag: 'space2dash', group: 'space-tamper', description: 'Replace space with -- and newline' },
      { id: 'tamper-space2morecomment', label: 'space2morecomment', flag: 'space2morecomment', group: 'space-tamper', description: 'Replace space with longer comment' },
      { id: 'tamper-space2morehash', label: 'space2morehash', flag: 'space2morehash', group: 'space-tamper', description: 'Replace space with # and more' },
      { id: 'tamper-space2plus', label: 'space2plus', flag: 'space2plus', group: 'space-tamper', description: 'Replace space with +' },
      { id: 'tamper-space2randomblank', label: 'space2randomblank', flag: 'space2randomblank', group: 'space-tamper', description: 'Replace space with random blank char' },

      // Comparison/Operator
      { id: 'tamper-between', label: 'between', flag: 'between', description: 'Replace > with BETWEEN' },
      { id: 'tamper-equaltolike', label: 'equaltolike', flag: 'equaltolike', description: 'Replace = with LIKE' },
      { id: 'tamper-equaltorlike', label: 'equaltorlike', flag: 'equaltorlike', description: 'Replace = with RLIKE' },
      { id: 'tamper-greatest', label: 'greatest', flag: 'greatest', description: 'Replace > with GREATEST' },
      { id: 'tamper-least', label: 'least', flag: 'least', description: 'Replace < with LEAST' },

      // Comments
      { id: 'tamper-randomcomments', label: 'randomcomments', flag: 'randomcomments', description: 'Add random comments' },
      { id: 'tamper-commentbeforeparentheses', label: 'commentbeforeparentheses', flag: 'commentbeforeparentheses', description: 'Add comment before ()' },

      // Other
      { id: 'tamper-appendnullbyte', label: 'appendnullbyte', flag: 'appendnullbyte', description: 'Append null byte' },
      { id: 'tamper-binary', label: 'binary', flag: 'binary', description: 'Binary encode' },
      { id: 'tamper-commalesslimit', label: 'commalesslimit', flag: 'commalesslimit', description: 'LIMIT without comma' },
      { id: 'tamper-commalessmid', label: 'commalessmid', flag: 'commalessmid', description: 'MID without comma' },
      { id: 'tamper-multiplespaces', label: 'multiplespaces', flag: 'multiplespaces', description: 'Add multiple spaces' },
      { id: 'tamper-scientific', label: 'scientific', flag: 'scientific', description: 'Scientific notation' },
      { id: 'tamper-symboliclogical', label: 'symboliclogical', flag: 'symboliclogical', description: 'Replace AND/OR with symbols' },
      { id: 'tamper-ord2ascii', label: 'ord2ascii', flag: 'ord2ascii', description: 'Replace ORD with ASCII' },
    ],
    waf: [
      { id: 'tamper-modsecurityversioned', label: 'modsecurityversioned', flag: 'modsecurityversioned', group: 'versioned-tamper', description: 'ModSecurity bypass with versioned comments' },
      { id: 'tamper-modsecurityzeroversioned', label: 'modsecurityzeroversioned', flag: 'modsecurityzeroversioned', group: 'versioned-tamper', description: 'ModSecurity bypass with zero-versioned' },
      { id: 'tamper-bluecoat', label: 'bluecoat', flag: 'bluecoat', description: 'Blue Coat bypass' },
      { id: 'tamper-varnish', label: 'varnish', flag: 'varnish', description: 'Varnish WAF bypass' },
      { id: 'tamper-luanginx', label: 'luanginx', flag: 'luanginx', description: 'Lua Nginx WAF bypass' },
      { id: 'tamper-luanginxmore', label: 'luanginxmore', flag: 'luanginxmore', description: 'Lua Nginx WAF bypass (extended)' },
      { id: 'tamper-xforwardedfor', label: 'xforwardedfor', flag: 'xforwardedfor', description: 'Add fake X-Forwarded-For header' },
    ],
    custom: [
      { id: 'tamper-custom', label: 'Custom Tampers (--tamper)', flag: '--tamper', input: true, placeholder: 'space2comment,between,randomcase', conflictsWithTampers: true, description: 'Manually specify tamper scripts separated by commas' },
    ]
  },

  examples: [
    'sqlmap -u "http://example.com?id=1" --dbs --batch',
    'sqlmap -u "http://example.com?id=1" --tamper=space2comment,between --random-agent',
    'sqlmap -u "http://example.com?id=1" --technique=BEUST --level 5 --risk 3',
    'sqlmap -u "http://example.com?id=1" --tamper=randomcase,charencode --dbs --batch',
    'sqlmap -u "http://example.com?id=1" --proxy=http://127.0.0.1:8080 --batch'
  ],
  conflictGroups: {
    // Target specification
    'target-method': 'Only one target specification method (URL, direct DB, log file, etc.)',

    // Request options
    'user-agent': 'Only one user-agent method (custom, random, or mobile)',

    // Injection options
    'invalidation-method': 'Only one invalidation method (bignum, logical, or string)',

    // Detection options
    'comparison-method': 'Only one comparison method (text-only or titles)',

    // Enumeration options
    'sql-execution': 'Only one SQL execution method (query, shell, or file)',

    // OS access options
    'os-execution': 'Only one OS execution method (command or shell)',
    'registry-action': 'Only one registry action (read, add, or delete)',

    // Tamper scripts
    'union-tamper': 'Only one union-based tamper at a time',
    'case-tamper': 'Only one case modification tamper at a time',
    'space-tamper': 'Only one space replacement tamper at a time',
    'versioned-tamper': 'Only one versioned keywords tamper at a time'
  },
  validateTarget: (target) => {
    if (!target.includes('?') && !target.includes('=')) {
      return {
        valid: true,
        warning: 'Tip: SQLMap usually needs a URL parameter (for example, ?id=1) or POST data.'
      };
    }
    return { valid: true };
  }
};
