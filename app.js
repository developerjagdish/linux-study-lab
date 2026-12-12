/* Linux 501 — syllabus and past-paper aligned offline tutor */
'use strict';

const unitData = [
  {
    id: 1, title: 'Linux foundations', subtitle: 'Features, architecture, shells, files and the FHS directory tree.',
    topics: [
      { id:'1.1', title:'Features of Linux OS', marks:'5 MARKS · REPEATED', body:`
        <div class="exam-box"><strong>Past-paper alert</strong>Asked as a 5-mark question in March 2026. Start with a definition, write 8–10 headed points, then conclude.</div>
        <h3>Definition</h3><p>Linux is a free, open-source, Unix-like, multiuser and multitasking operating system built around the Linux kernel. A distribution combines the kernel with GNU utilities, libraries, package management, a shell and applications.</p>
        <h3>Scoring features</h3><ol><li><b>Open source:</b> source code can be studied, modified and redistributed under the GPL.</li><li><b>Portable:</b> largely written in C and available for x86, ARM, servers, mobiles and embedded devices.</li><li><b>Multiuser:</b> many users can work simultaneously with separate accounts, homes and permissions.</li><li><b>Multitasking and multiprocessing:</b> schedules many processes and uses multiple CPU cores.</li><li><b>Security:</b> users/groups, ownership, rwx permissions, authentication and process isolation.</li><li><b>Hierarchical file system:</b> everything starts at <code>/</code>; devices and many kernel interfaces appear as files.</li><li><b>Powerful shell:</b> commands can be combined with pipes and automated using shell scripts.</li><li><b>Networking:</b> strong built-in TCP/IP and server capabilities.</li><li><b>Stable and reliable:</b> memory protection and mature process management permit long uptimes.</li><li><b>Customizable:</b> many shells, desktop environments, kernels and distributions.</li></ol>
        <div class="memory-box"><strong>Memory line: OPMSS HNRC</strong>Open, Portable, Multiuser, multitasking, Secure, Shell, Hierarchy, Networking, Reliable, Customizable.</div>` },
      { id:'1.2', title:'Components and architecture', marks:'5 MARKS · OCT 2025', body:`
        <div class="exam-box"><strong>Exact October 2025 question</strong>“What are the main components of Linux operating system?” Draw the layer order for extra clarity.</div>
        <div class="code-block">Users / Applications
        ↓
Shell + GNU utilities + system services
        ↓ system calls
Kernel (process, memory, files, devices, network)
        ↓
Hardware (CPU, RAM, disk, devices)</div>
        <table><tr><th>Component</th><th>Function</th></tr><tr><td>Hardware</td><td>Physical CPU, memory, storage and input/output devices.</td></tr><tr><td>Kernel</td><td>Core loaded at boot. Manages processes, CPU scheduling, memory, filesystems, device drivers, networking and system calls.</td></tr><tr><td>Shell</td><td>Command interpreter and user interface. Reads a command, expands it and requests kernel services by starting programs.</td></tr><tr><td>GNU utilities</td><td>Commands such as <code>ls</code>, <code>cp</code>, <code>grep</code> and <code>sort</code> that provide the working environment.</td></tr><tr><td>Libraries</td><td>Reusable functions through which applications access kernel services.</td></tr><tr><td>Applications</td><td>Editors, browsers, database tools, desktop programs and user software.</td></tr></table>
        <div class="warning-box"><strong>Do not write “shell is part of the kernel.”</strong>The shell is an ordinary user-space program. Kernel mode is privileged; utilities and shells run in user mode.</div>` },
      { id:'1.3', title:'Shells: Bash, Zsh and Dash', marks:'THEORY + VIVA', body:`
        <p>A shell is a command-language interpreter between user and operating system. It shows a prompt, parses and expands input, handles redirection/pipes, launches programs, and supports variables and scripting.</p>
        <table><tr><th>Shell</th><th>Strength</th><th>Typical use</th></tr><tr><td>Bash</td><td>Feature-rich, history, completion, arrays, widely documented</td><td>Interactive login and syllabus scripts</td></tr><tr><td>Zsh</td><td>Advanced completion, spelling correction, themes, powerful globbing</td><td>Highly customized interactive work</td></tr><tr><td>Dash</td><td>Small and fast; POSIX-focused; lacks many Bash extensions</td><td><code>/bin/sh</code> system scripts on Ubuntu/Debian</td></tr></table>
        <div class="code-block"><span class="cmd">echo $SHELL</span>     <span class="comment"># configured login shell</span>
<span class="cmd">ps -p $$</span>       <span class="comment"># current shell process</span>
<span class="cmd">cat /etc/shells</span>  <span class="comment"># permitted login shells</span></div>
        <p><b>Kernel vs shell:</b> kernel manages resources continuously; shell accepts commands and starts programs. <b>CLI vs shell:</b> CLI is the interaction style; shell is the program implementing it.</p>` },
      { id:'1.4', title:'Files, types, paths and inodes', marks:'SHORT + PRACTICAL', body:`
        <p>Linux treats regular data, directories, devices and communication endpoints through a common file interface. <code>ls -l</code> shows the type as its first character.</p>
        <table><tr><th>Character</th><th>Type</th><th>Example</th></tr><tr><td><code>-</code></td><td>Regular text or binary file</td><td><code>/etc/passwd</code>, executable</td></tr><tr><td><code>d</code></td><td>Directory</td><td><code>/home</code></td></tr><tr><td><code>l</code></td><td>Symbolic link</td><td>shortcut to another path</td></tr><tr><td><code>c</code></td><td>Character device (stream)</td><td>terminal</td></tr><tr><td><code>b</code></td><td>Block device</td><td>disk</td></tr><tr><td><code>p</code></td><td>Named pipe/FIFO</td><td>interprocess stream</td></tr><tr><td><code>s</code></td><td>Socket</td><td>process communication</td></tr></table>
        <h3>Paths</h3><ul><li><b>Absolute:</b> begins at root, e.g. <code>/home/asha/note</code>; independent of current directory.</li><li><b>Relative:</b> interpreted from <code>pwd</code>, e.g. <code>../note</code>.</li><li><code>.</code> current directory; <code>..</code> parent; <code>~</code> home; names starting with <code>.</code> are hidden.</li></ul>
        <p>An <b>inode</b> stores type, owner, group, permissions, timestamps, size and disk-block addresses—not the filename. A directory maps names to inode numbers. Check with <code>ls -i</code>.</p>` },
      { id:'1.5', title:'Linux directory structure (FHS)', marks:'5 MARKS · REPEATED', body:`
        <div class="exam-box"><strong>Appeared in both supplied papers</strong>Draw a tree rooted at <code>/</code> and explain at least ten directories.</div>
        <table><tr><th>Directory</th><th>Exam-ready purpose</th></tr><tr><td><code>/</code></td><td>Root of the entire hierarchy; not the same as user <code>/root</code>.</td></tr><tr><td><code>/bin</code></td><td>Essential user commands needed for boot/recovery (often linked into <code>/usr/bin</code>).</td></tr><tr><td><code>/sbin</code></td><td>Essential system-administration commands.</td></tr><tr><td><code>/etc</code></td><td>Host-specific system configuration; <code>/etc/passwd</code> stores account records, not passwords.</td></tr><tr><td><code>/home</code></td><td>Ordinary users’ home directories.</td></tr><tr><td><code>/root</code></td><td>Superuser’s home directory.</td></tr><tr><td><code>/usr</code></td><td>Shareable applications, libraries, documentation and read-only userland data.</td></tr><tr><td><code>/var</code></td><td>Variable data: logs, spool, cache, mail and databases.</td></tr><tr><td><code>/tmp</code></td><td>Temporary files; commonly world-writable with sticky bit.</td></tr><tr><td><code>/dev</code></td><td>Device files. October MCQ answer: <b>/dev</b>.</td></tr><tr><td><code>/proc</code></td><td>Virtual process/kernel information, e.g. <code>/proc/cpuinfo</code>.</td></tr><tr><td><code>/sys</code></td><td>Virtual kernel/device model information.</td></tr><tr><td><code>/boot</code></td><td>Kernel, bootloader and boot-related files.</td></tr><tr><td><code>/lib</code></td><td>Essential shared libraries and kernel modules.</td></tr><tr><td><code>/media</code></td><td>Automatic mount points for removable media.</td></tr><tr><td><code>/mnt</code></td><td>Temporary/manual mount point.</td></tr><tr><td><code>/opt</code></td><td>Add-on third-party application packages.</td></tr><tr><td><code>/run</code></td><td>Runtime state since boot: PIDs, sockets and locks.</td></tr></table>
        <div class="memory-box"><strong>/dev/null</strong>A special character device that discards everything written to it and returns immediate end-of-file when read—called the “bit bucket.” Example: <code>command 2&gt;/dev/null</code>.</div>` }
    ]
  },
  {
    id: 2, title: 'Commands and system control', subtitle: 'Navigation, files, permissions, text, processes, jobs and scheduling.',
    topics: [
      { id:'2.1', title:'Command anatomy and help', marks:'CORE PRACTICAL', body:`<p>General form: <code>command [options] [arguments]</code>. Options alter behavior; arguments identify targets. Linux names and options are case-sensitive.</p><div class="code-block"><span class="cmd">ls -lah /var/log</span>
│   │    └─ argument
│   └────── combined short options
└────────── command</div><ul><li><code>man command</code>: manual page; use <code>/word</code> to search, <code>n</code> for next, <code>q</code> to quit.</li><li><code>command --help</code>: quick option summary.</li><li><code>type name</code>: says whether name is alias, builtin or executable.</li><li><code>which name</code>: path of executable selected from <code>$PATH</code>.</li><li><code>--</code>: ends option processing, useful for a filename beginning with <code>-</code>: <code>rm -- -note</code>.</li></ul>` },
      { id:'2.2', title:'Permissions, ownership and umask', marks:'HIGH PROBABILITY', body:`
        <p><code>ls -l</code> example: <code>-rwxr-x---</code> = regular file; owner <code>rwx</code>; group <code>r-x</code>; others <code>---</code>.</p>
        <table><tr><th>Permission</th><th>On file</th><th>On directory</th></tr><tr><td>r (4)</td><td>read contents</td><td>list names</td></tr><tr><td>w (2)</td><td>modify contents</td><td>create/delete/rename entries</td></tr><tr><td>x (1)</td><td>execute program/script</td><td>enter/search directory</td></tr></table>
        <h3>Relative (symbolic) permission</h3><p>Who <code>u,g,o,a</code> + operation <code>+,-,=</code> + permission. Examples: <code>chmod go-w note</code> (October answer), <code>chmod u+x run.sh</code>, <code>chmod g=rw file</code>.</p>
        <h3>Absolute (octal) permission</h3><p>Add r=4, w=2, x=1 for owner/group/others: <code>chmod 754 file</code> means <code>rwxr-xr--</code>. This directly answers the March “relative vs absolute” question.</p>
        <h3>umask</h3><p>Mask removes default permissions: files start from 666 and directories from 777. With <code>umask 022</code>, files become 644 and directories 755. Subtract by permission bits, not ordinary decimal arithmetic.</p>
        <div class="warning-box"><strong>Directory deletion trap</strong>Deletion depends mainly on write + execute permission of the parent directory, not the target file’s write bit.</div>` },
      { id:'2.3', title:'Processes and job control', marks:'REPEATED', body:`
        <p>A <b>program</b> is passive code on disk; a <b>process</b> is a running program with PID, state, memory, open files and security context. The kernel creates, schedules, blocks and terminates processes.</p>
        <table><tr><th>State</th><th>Meaning</th></tr><tr><td>R</td><td>running or runnable</td></tr><tr><td>S</td><td>interruptible sleep</td></tr><tr><td>D</td><td>uninterruptible I/O sleep</td></tr><tr><td>T</td><td>stopped</td></tr><tr><td>Z</td><td>zombie: exited but parent has not collected status</td></tr></table>
        <p><b>Foreground:</b> owns terminal input and shell waits. <b>Background:</b> started with <code>&amp;</code>; shell immediately prompts. <code>Ctrl+Z</code> stops foreground; <code>bg %1</code> continues in background; <code>fg %1</code> returns it.</p>
        <div class="code-block"><span class="cmd">sleep 300 &amp;</span>  <span class="comment"># $! is PID of last background process</span>
<span class="cmd">jobs -l</span>
<span class="cmd">kill $!</span>     <span class="comment"># March MCQ answer</span></div>
        <p>In <code>ps</code>, TTY <code>?</code> means the process has no controlling terminal, common for daemons/services. PID identifies process; PPID identifies parent.</p>` },
      { id:'2.4', title:'Scheduling: at, batch and cron', marks:'OCT 2025 + VIVA', body:`
        <table><tr><th>Tool</th><th>When</th><th>Key difference</th></tr><tr><td><code>at</code></td><td>one time at a specified clock time</td><td><code>at 10:30 PM</code>, <code>at now + 2 hours</code></td></tr><tr><td><code>batch</code></td><td>one time when system load permits</td><td>queues work without an exact start time</td></tr><tr><td><code>cron</code></td><td>recurring schedule</td><td>cron daemon reads crontabs every minute</td></tr></table>
        <div class="code-block"><span class="comment"># minute hour day-of-month month day-of-week command</span>
30 6 * * 1-5 /home/me/backup.sh
0 0 1 * * echo month-start &gt;&gt; /tmp/log</div>
        <p>Fields allow numbers, <code>*</code> any, comma lists, hyphen ranges and slash steps. Use absolute command paths and redirect output in cron because its environment is minimal. <code>crontab -e</code> edit, <code>-l</code> list, <code>-r</code> remove.</p>` },
      { id:'2.5', title:'Text-processing pipeline method', marks:'PRACTICAL', body:`
        <p>Think left to right: <b>select rows → select columns → transform → sort → count/output</b>.</p>
        <div class="code-block"><span class="comment"># empno|ename|designation|department|doj|salary</span>
<span class="cmd">grep -i '|manager|' emp | cut -d'|' -f2,6 | sort -t'|' -k2,2nr</span></div>
        <ol><li><code>grep</code> keeps manager rows.</li><li><code>cut</code> extracts name and salary.</li><li><code>sort</code> uses pipe delimiter, second field, numeric reverse.</li></ol><p><code>uniq</code> only compares adjacent lines, so sort first unless data is already grouped. Use <code>tee</code> when output must be seen and saved.</p>` }
    ]
  },
  {
    id: 3, title: 'Shell scripting', subtitle: 'Scripts, expansions, redirection, control flow, tests and arithmetic.',
    topics: [
      { id:'3.1', title:'Create and execute a shell script', marks:'PRACTICAL + VIVA', body:`
        <div class="code-block"><span class="cmd">#!/bin/bash</span>
<span class="comment"># A comment; the shebang selects interpreter.</span>
echo "Hello, $USER"
exit 0</div>
        <ol><li>Create with <code>nano hello.sh</code> or <code>vi hello.sh</code>.</li><li>Make executable: <code>chmod u+x hello.sh</code>.</li><li>Run: <code>./hello.sh</code>. The <code>./</code> is needed because current directory is normally not in <code>$PATH</code>.</li><li>Alternative: <code>bash hello.sh</code> reads it with Bash and does not require execute permission.</li></ol>
        <p><b>Debug:</b> <code>bash -n script.sh</code> checks syntax; <code>bash -x script.sh</code> traces expanded commands; <code>set -x</code>/<code>set +x</code> toggles tracing inside.</p>
        <h3>Variables and input</h3><div class="code-block">name="Asha"          <span class="comment"># no spaces around =</span>
read -r -p "Name: " name
echo "Hello $name"  <span class="comment"># quote expansions</span></div>` },
      { id:'3.2', title:'Metacharacters, quoting and expansion', marks:'MCQ + THEORY', body:`
        <table><tr><th>Form</th><th>Meaning</th></tr><tr><td><code>*</code></td><td>zero or more filename characters</td></tr><tr><td><code>?</code></td><td>exactly one filename character</td></tr><tr><td><code>[abc]</code></td><td>one character from set; <code>[!0-9]</code> not a digit</td></tr><tr><td><code>~</code></td><td>home directory</td></tr><tr><td><code>$var</code></td><td>parameter expansion</td></tr><tr><td><code>$(command)</code></td><td>command substitution; output becomes text</td></tr><tr><td><code>$(( expression ))</code></td><td>integer arithmetic expansion</td></tr></table>
        <p><b>Single quotes</b> preserve every character literally. <b>Double quotes</b> still expand <code>$var</code>, <code>$(...)</code> and escapes. A backslash protects one following character.</p>
        <div class="code-block">echo '*.txt'       <span class="comment"># literal *.txt</span>
echo "Home: $HOME" <span class="comment"># variable expands</span>
echo *.txt         <span class="comment"># shell expands matching filenames</span></div>
        <div class="warning-box"><strong>Glob is not regex</strong>Shell <code>*</code> means any filename characters. Regex <code>*</code> repeats the preceding atom. They are different languages.</div>` },
      { id:'3.3', title:'Redirection, pipes and file descriptors', marks:'8 MARKS · MAR 2026', body:`
        <p>Redirection changes where a command receives input or sends output. Every process normally has descriptor 0 stdin, 1 stdout and 2 stderr.</p>
        <table><tr><th>Operator</th><th>Meaning and example</th></tr><tr><td><code>&gt;</code></td><td>stdout to file; creates/truncates: <code>ls &gt; out</code></td></tr><tr><td><code>&gt;&gt;</code></td><td>append stdout: <code>date &gt;&gt; log</code></td></tr><tr><td><code>&lt;</code></td><td>stdin from file: <code>wc -l &lt; names</code></td></tr><tr><td><code>2&gt;</code></td><td>stderr to file: <code>find / -name x 2&gt; errors</code></td></tr><tr><td><code>2&gt;&amp;1</code></td><td>send stderr to current stdout destination</td></tr><tr><td><code>|</code></td><td>stdout of left command becomes stdin of right command</td></tr><tr><td><code>tee</code></td><td>copy stdin to screen and file</td></tr></table>
        <div class="code-block"><span class="cmd">command &gt;all.log 2&gt;&amp;1</span> <span class="comment"># order matters</span>
<span class="cmd">command 2&gt;&amp;1 &gt;out</span>     <span class="comment"># stderr still goes to old screen</span>
<span class="cmd">sort names | uniq -c | tee counts</span></div>
        <p>A pipe passes data, not command-line arguments. Each stage is a filter. Redirection is set up by the shell before executing the command.</p>` },
      { id:'3.4', title:'Positional and special parameters', marks:'MAR 2026 MCQ', body:`
        <table><tr><th>Parameter</th><th>Meaning</th></tr><tr><td><code>$0</code></td><td>script name</td></tr><tr><td><code>$1 … $9</code></td><td>command-line arguments (positional parameters)</td></tr><tr><td><code>${10}</code></td><td>argument ten; braces required</td></tr><tr><td><code>$#</code></td><td>number of arguments</td></tr><tr><td><code>"$@"</code></td><td>all arguments, preserving each as a separate word</td></tr><tr><td><code>"$*"</code></td><td>all arguments as one word when quoted</td></tr><tr><td><code>$$</code></td><td>current shell PID</td></tr><tr><td><code>$?</code></td><td>exit status of last command: 0 success, nonzero failure</td></tr><tr><td><code>$!</code></td><td>PID of most recent background process</td></tr></table>
        <div class="code-block">#!/bin/bash
printf 'Script=%s count=%s first=%s\n' "$0" "$#" "$1"
for arg in "$@"; do echo "$arg"; done</div>` },
      { id:'3.5', title:'if, case and logical operators', marks:'SCRIPT WRITING', body:`
        <div class="code-block">if [ "$marks" -ge 40 ]; then
  echo "Pass"
elif [ "$marks" -ge 0 ]; then
  echo "Fail"
else
  echo "Invalid"
fi

case "$choice" in
  1) echo "Add" ;;
  2|3) echo "Other" ;;
  *) echo "Invalid" ;;  <span class="comment"># default case: March MCQ</span>
esac</div>
        <p><code>cmd1 &amp;&amp; cmd2</code> runs cmd2 only if cmd1 succeeds. <code>cmd1 || cmd2</code> runs cmd2 only if cmd1 fails. <code>! cmd</code> reverses status. These use exit status and provide short-circuit evaluation.</p>
        <div class="warning-box"><strong>Spacing is syntax</strong><code>[ "$x" -gt 5 ]</code> needs spaces around brackets. Quote string variables to avoid empty-value and word-splitting errors.</div>` },
      { id:'3.6', title:'for, while and until loops', marks:'SCRIPT WRITING', body:`
        <div class="code-block"><span class="comment"># list loop</span>
for file in *.txt; do echo "$file"; done

<span class="comment"># counter loop</span>
i=1
while [ "$i" -le 5 ]; do
  echo "$i"
  i=$((i + 1))
done

<span class="comment"># repeats while condition is false</span>
until [ -f ready ]; do sleep 1; done</div>
        <p><code>break</code> exits the nearest loop; <code>continue</code> skips to its next iteration. <code>while</code> continues on successful condition; <code>until</code> continues on failed condition.</p>` },
      { id:'3.7', title:'test, [ ] and condition operators', marks:'SCRIPT PRACTICAL', body:`
        <table><tr><th>Type</th><th>Important tests</th></tr><tr><td>File</td><td><code>-e</code> exists, <code>-f</code> regular, <code>-d</code> directory, <code>-r -w -x</code> access, <code>-s</code> nonempty, <code>-L</code> symlink</td></tr><tr><td>Numeric</td><td><code>-eq -ne -lt -le -gt -ge</code></td></tr><tr><td>String</td><td><code>-z</code> empty, <code>-n</code> nonempty, <code>=</code> equal, <code>!=</code> unequal</td></tr><tr><td>Boolean</td><td><code>!</code> not; prefer shell <code>&amp;&amp;</code> and <code>||</code> between tests</td></tr></table>
        <div class="code-block">if [ -f "$1" ] &amp;&amp; [ -r "$1" ]; then
  echo "Readable file"
fi</div>` },
      { id:'3.8', title:'Arithmetic: expr and $(( ))', marks:'OCT 2025 · 8 MARK OPTION', body:`
        <p><code>expr</code> evaluates integer arithmetic, comparison and some string operations, then prints the result. Operators must be separate arguments; escape shell metacharacters.</p>
        <div class="code-block">expr 8 + 4       <span class="comment"># 12</span>
expr 8 \* 4      <span class="comment"># 32; * escaped</span>
result=$(expr "$a" + "$b")
result=$((a + b)) <span class="comment"># modern, clearer, no $ needed inside</span>
((count++))       <span class="comment"># arithmetic command</span></div>
        <p><b>Exam comparison:</b> <code>expr</code> is an external command and spacing/escaping are required. <code>$(( ))</code> is shell arithmetic expansion, supports normal expression syntax, and is preferred in scripts. Both perform integer—not floating-point—arithmetic in this syllabus context.</p>` }
    ]
  },
  {
    id: 4, title: 'Regex, grep and sed', subtitle: 'Pattern language, row filtering and stream editing for exam datasets.',
    topics: [
      { id:'4.1', title:'Regular expressions: BRE and ERE', marks:'MCQ + PRACTICAL', body:`
        <p>A regular expression describes a text pattern. <b>BRE</b> is default for <code>grep</code>/<code>sed</code>; <b>ERE</b> is used by <code>grep -E</code>/<code>egrep</code>.</p>
        <table><tr><th>Pattern</th><th>Meaning</th><th>Example</th></tr><tr><td><code>^</code></td><td>start of line</td><td><code>^A</code></td></tr><tr><td><code>$</code></td><td>end of line</td><td><code>pat$</code> — March answer</td></tr><tr><td><code>.</code></td><td>any one character</td><td><code>c.t</code></td></tr><tr><td><code>[abc]</code></td><td>one listed character</td><td><code>[0-9]</code></td></tr><tr><td><code>[^abc]</code></td><td>one character not listed</td><td><code>[^0-9]</code></td></tr><tr><td><code>*</code></td><td>zero or more of previous atom</td><td><code>ab*</code></td></tr><tr><td><code>\{m,n\}</code> BRE</td><td>repetition range</td><td><code>[0-9]\{3\}</code></td></tr><tr><td><code>+ ? | ( )</code></td><td>ERE one+, optional, alternation, group</td><td><code>grep -E 'cat|dog'</code></td></tr></table>
        <div class="warning-box"><strong>Anchors match positions</strong><code>^</code> inside a bracket first means negation; outside it means line start. <code>$pat</code> is not an end-anchor pattern; <code>pat$</code> is.</div>` },
      { id:'4.2', title:'grep, egrep and fgrep', marks:'HIGH PRACTICAL', body:`
        <table><tr><th>Command</th><th>Pattern mode</th></tr><tr><td><code>grep</code></td><td>Basic regex (BRE)</td></tr><tr><td><code>egrep</code> / <code>grep -E</code></td><td>Extended regex (ERE)</td></tr><tr><td><code>fgrep</code> / <code>grep -F</code></td><td>Fixed literal strings; regex characters lose special meaning</td></tr></table>
        <div class="code-block"><span class="cmd">grep -in '^error' app.log</span>       <span class="comment"># ignore case + line no.</span>
<span class="cmd">grep -v '^[[:space:]]*$' file</span> <span class="comment"># remove blank lines</span>
<span class="cmd">grep -E '^(yes|no)$' file</span>
<span class="cmd">grep -F 'a.b' file</span>             <span class="comment"># literal dot</span></div>
        <p>High-value options: <code>-i</code> ignore case, <code>-v</code> invert, <code>-n</code> line number, <code>-c</code> count matching lines, <code>-l</code> matching filenames, <code>-w</code> whole word, <code>-x</code> whole line, <code>-o</code> only match, <code>-r</code> recursive.</p>` },
      { id:'4.3', title:'sed stream editing', marks:'BOTH PAPERS · VERY HIGH', body:`
        <p><code>sed</code> reads each input line into pattern space, applies commands, and normally prints the result. It does not change the source unless output is redirected or <code>-i</code> is used.</p>
        <div class="code-block"><span class="cmd">sed 's/admin/account/' emp</span>       <span class="comment"># first per line</span>
<span class="cmd">sed 's/admin/account/g' emp</span>      <span class="comment"># every occurrence</span>
<span class="cmd">sed -n '5,10p' file</span>             <span class="comment"># -n suppresses default print</span>
<span class="cmd">sed '10,$d' emp</span>                 <span class="comment"># delete line 10 to last</span>
<span class="cmd">sed 's/^/  /' emp.lst</span>            <span class="comment"># add 2 spaces before every line</span>
<span class="cmd">sed '/manager/w mlist' emp</span>       <span class="comment"># write matching records</span></div>
        <table><tr><th>Command</th><th>Use</th></tr><tr><td><code>s/old/new/g</code></td><td>substitute; delimiter may be changed: <code>s#/#-#g</code></td></tr><tr><td><code>d</code></td><td>delete selected lines</td></tr><tr><td><code>p</code></td><td>print; usually with <code>-n</code> to avoid double output</td></tr><tr><td><code>i\text</code></td><td>insert before addressed line</td></tr><tr><td><code>a\text</code></td><td>append after addressed line</td></tr><tr><td><code>c\text</code></td><td>replace addressed line</td></tr></table>
        <p>Addresses can be line numbers (<code>3</code>), ranges (<code>2,5</code>), last line (<code>$</code>) or regexes (<code>/manager/</code>). Safest edit: <code>sed '...' file &gt; temp &amp;&amp; mv temp file</code>.</p>` },
      { id:'4.4', title:'Past-paper employee file solutions', marks:'MAR 2026 · 8 MARKS', body:`
        <p>Given <code>empno|ename|designation|department|doj|salary</code>:</p>
        <h3>1. Designations that are unique (not repeated)</h3><div class="code-block"><span class="cmd">cut -d'|' -f3 emp | sort | uniq -u</span></div><p><code>uniq -u</code> prints groups occurring exactly once; sorting makes equal designations adjacent.</p>
        <h3>2. Copy manager records to mlist</h3><div class="code-block"><span class="cmd">grep -i '|manager|' emp &gt; mlist</span></div>
        <h3>3. Substitute admin with account</h3><div class="code-block"><span class="cmd">sed 's/|admin|/|account|/g' emp</span></div><p>Delimiters prevent changing <code>administrator</code>. Redirect to a new file if persistence is required.</p>
        <h3>4. Delete records 10 through last</h3><div class="code-block"><span class="cmd">sed '10,$d' emp</span></div>
        <div class="exam-box"><strong>Answer discipline</strong>Write the command, then one sentence explaining each stage. Do not use <code>uniq -u</code> before sorting.</div>` }
    ]
  }
];

const C = (name, category, purpose, syntax, options, examples, trap='', priority='') => ({name,category,purpose,syntax,options,examples,trap,priority});
const commandData = [
  C('pwd','Navigation','Print the absolute path of the current working directory.','pwd [-L|-P]',[['-L','logical path; keep symbolic links (default)'],['-P','physical path; resolve symbolic links']],[['pwd','show current directory'],['pwd -P','show resolved physical path']],'pwd prints; cd changes.','PYQ'),
  C('cd','Navigation','Change the shell’s current working directory. It is a shell builtin.','cd [directory]',[['~ or no arg','go to home'],['..','parent directory'],['-','previous directory and print it'],['.','current directory']],[['cd /etc','absolute path'],['cd ../notes','relative path'],['cd "Study Files"','quote spaces']],'A child process cannot change its parent shell directory.','HIGH'),
  C('mkdir','Navigation','Create one or more directories.','mkdir [options] directory...', [['-p','create missing parents; no error if existing'],['-m MODE','set permissions while creating'],['-v','report each created directory']],[['mkdir project','create one'],['mkdir -p app/src/assets','create tree'],['mkdir -m 700 private','owner-only directory']]),
  C('rmdir','Navigation','Remove empty directories only.','rmdir [options] directory...', [['-p','remove directory and empty ancestors'],['-v','verbose']],[['rmdir empty','remove empty directory'],['rmdir -p a/b/c','remove c, b, a if each becomes empty']],'Use rm -r for nonempty trees; verify path first.','PYQ'),
  C('ls','Navigation','List directory entries and metadata.','ls [options] [path...]',[['-a','include hidden entries . and ..'],['-A','hidden entries except . and ..'],['-l','long format'],['-h','human sizes; use with -l'],['-R','recursive'],['-d','show directory itself, not contents'],['-t / -S','sort by time / size'],['-r','reverse order'],['-i','inode number'],['-F','append type indicators']],[['ls -lah','detailed, hidden, readable sizes'],['ls -ld /tmp','metadata of /tmp itself'],['ls -lt | head','newest entries']],'Old-paper scan says “is”; intended command is ls.','PYQ'),
  C('tree','Navigation','Display directory hierarchy as an indented tree.','tree [options] [directory]',[['-a','include hidden'],['-d','directories only'],['-L N','maximum depth'],['-p','permissions'],['-f','full path'],['-h','human sizes']],[['tree -L 2 project','two levels'],['tree -ad','hidden directories only']],'May need installation; ls -R is the standard fallback.'),
  C('cat','Files','Concatenate files to standard output; also create/append small text files.','cat [options] [file...]',[['-n','number all lines'],['-b','number nonblank lines'],['-s','squeeze repeated blank lines'],['-E','show $ at line ends'],['-T','show tabs as ^I']],[['cat a b > all','combine into all'],['cat > note','type until Ctrl+D; overwrite'],['cat >> note','append typed input']],'Do not use to view huge/binary files.'),
  C('rm','Files','Remove directory entries (files); removal is normally permanent.','rm [options] file...', [['-i','ask before every removal'],['-I','single prompt for many/recursive files'],['-f','force; ignore missing; never prompt'],['-r / -R','recursive directories'],['-d','remove empty directory'],['-v','verbose'],['--','end options']],[['rm -i note','safe interactive delete'],['rm -r olddir','recursive delete'],['rm -- -strange','remove name beginning -']],'rm -rf is destructive; check pwd and arguments. Oct answer for safe delete: rm -i file.','PYQ'),
  C('cp','Files','Copy files or directory trees.','cp [options] source destination',[['-i','prompt before overwrite'],['-n','never overwrite'],['-r / -R','copy directories recursively'],['-a','archive: preserve and recurse'],['-p','preserve mode, owner, timestamps when allowed'],['-u','copy only if source newer/missing'],['-v','verbose']],[['cp a backup/','copy file into dir'],['cp -r site site.bak','copy tree'],['cp -a src/ dst/','archive contents']],'A trailing slash can affect directory meaning; verify destination.'),
  C('mv','Files','Move or rename files/directories.','mv [options] source destination',[['-i','prompt before overwrite'],['-n','do not overwrite'],['-f','force overwrite'],['-u','move if newer/missing'],['-v','verbose']],[['mv old new','rename file (March answer)'],['mv report ~/docs/','move into directory'],['mv -i a target','safe overwrite']],'Moving across filesystems becomes copy then delete.','PYQ'),
  C('touch','Files','Create an empty file if absent or update timestamps.','touch [options] file...', [['-a','change access time only'],['-m','change modification time only'],['-c','do not create'],['-d STRING','use specified date'],['-t STAMP','use [[CC]YY]MMDDhhmm[.ss]'],['-r FILE','copy reference timestamps']],[['touch newfile','create without opening'],['touch -c existing','update only if present'],['touch -r a b','copy a timestamps to b']],'October MCQ options appear flawed; correct standard command is touch filename.','PYQ'),
  C('chmod','Permissions','Change file mode bits symbolically or numerically.','chmod [options] MODE file...', [['u/g/o/a','owner/group/others/all'],['+ / - / =','add/remove/set exactly'],['r/w/x','read/write/execute'],['-R','recursive'],['--reference=FILE','copy mode'],['4/2/1','octal values r/w/x']],[['chmod go-w note','remove group/other write'],['chmod u+x run.sh','make owner executable'],['chmod 754 file','rwxr-xr--'],['chmod 1777 shared','sticky shared directory']],'Relative=symbolic change; absolute=octal complete mode. -R can expose or lock entire trees.','PYQ'),
  C('chgrp','Permissions','Change group ownership.','chgrp [options] GROUP file...', [['-R','recursive'],['-v','report changes'],['--reference=FILE','copy group from file']],[['chgrp students report','set group'],['chgrp -R web site/','recursive']],'User must own file and belong to target group unless privileged.'),
  C('chown','Permissions','Change owner and optionally group.','chown [options] OWNER[:GROUP] file...', [['-R','recursive'],['-h','affect symlink, not target'],['--reference=FILE','copy owner/group'],['OWNER:','owner and owner login group'],[':GROUP','group only']],[['chown asha file','owner'],['chown asha:students file','owner and group'],['chown -R www:www site','recursive']],'Changing owner normally requires root. Avoid careless recursive changes.'),
  C('umask','Permissions','Display or set permission bits removed from defaults.','umask [-S] [mask]',[['-S','show symbolic mask'],['MASK','set octal mask for current shell and children']],[['umask','show octal mask'],['umask 022','files 644; dirs 755'],['umask 077','files 600; dirs 700']],'Defaults: files 666, directories 777; execute is not added to new regular files.','HIGH'),
  C('who','System','Show users currently logged in.','who [options]',[['-H','headings'],['-a','all information'],['-b','last system boot'],['-q','names and count'],['-u','idle time and PID']],[['who','login sessions'],['who -b','boot time'],['who -q','names/count']]),
  C('whoami','System','Print effective user name of current process.','whoami',[],[['whoami','effective account']],'who shows sessions; whoami shows one effective identity.'),
  C('man','System','Display manual pages.','man [options] [section] name',[['-k KEYWORD','search descriptions (apropos)'],['-f NAME','one-line descriptions (whatis)'],['-a','show all matching pages'],['SECTION','e.g. 1 commands, 5 file formats']],[['man ls','ls manual'],['man 5 passwd','passwd file format'],['man -k permission','keyword search']],'Inside man: / search, n next, q quit.'),
  C('echo','System','Write arguments to standard output.','echo [options] [text...]',[['-n','no final newline'],['-e','interpret backslash escapes'],['-E','disable escape interpretation'],['\\n / \\t','newline / tab with -e']],[['echo "$HOME"','expand variable safely'],['echo -e "a\\nb"','two lines'],['echo data >> log','append']],'Use printf for portable formatted output; quote variables.'),
  C('date','System','Display or set date/time and format output.','date [options] [+FORMAT]',[['+%F','YYYY-MM-DD'],['+%T','HH:MM:SS'],['+%d-%m-%Y','custom format'],['-d STRING','display described date'],['-r FILE','file modification time'],['-s STRING','set system date; privileged']],[['date','current date/time'],['date +%F','ISO date'],['date -d "next Monday"','relative date']],'A leading + introduces output format.'),
  C('clear','System','Clear terminal display.','clear [-x]',[['-x','clear screen without scrollback when supported']],[['clear','clear terminal']],'It changes display, not shell history or files.'),
  C('head','Text','Print first part of files.','head [options] [file...]',[['-n N','first N lines; default 10'],['-n -N','all except last N lines'],['-c N','first N bytes'],['-q','never print headers'],['-v','always print headers']],[['head -n 5 file','first five'],['head -n -2 file','except last two']],'Use tail for final lines.','PYQ'),
  C('tail','Text','Print last part and optionally follow growth.','tail [options] [file...]',[['-n N','last N lines'],['-n +N','from line N onward'],['-c N','last N bytes'],['-f','follow appended data'],['-F','follow name and retry across rotation']],[['tail -n 5 file','last five'],['tail -n +10 file','line 10 onward'],['tail -f app.log','monitor log']]),
  C('cut','Text','Extract byte, character or delimited fields from each line.','cut OPTION [file...]',[['-b LIST','bytes'],['-c LIST','characters'],['-d CHAR','field delimiter'],['-f LIST','fields'],['--complement','select everything except LIST'],['-s','suppress lines without delimiter']],[['cut -d: -f1 /etc/passwd','usernames'],["cut -d'|' -f2,6 emp",'name and salary'],['cut -c1-8 file','first eight characters']],'Delimiter is one character; cut does not understand quoted CSV.','HIGH'),
  C('sort','Text','Sort input lines using selected keys.','sort [options] [file...]',[['-n','numeric'],['-r','reverse'],['-k START[,END]','key field'],['-t CHAR','field delimiter'],['-u','one line per equal key'],['-f','ignore case'],['-b','ignore leading blanks'],['-o FILE','write output file'],['-M','month names']],[['sort names','lexical'],['sort -n marks','numeric'],["sort -t'|' -k6,6nr emp",'salary descending']],'Lexical sort puts 10 before 2; use -n. Set both key start/end for exact field.'),
  C('cmp','Text','Compare two files byte by byte.','cmp [options] file1 file2',[['-s','silent; use exit status'],['-l','list every differing byte position/value'],['-n N','compare at most N bytes']],[['cmp a b','first difference'],['cmp -s a b && echo same','status test']],'cmp is byte-oriented; diff (outside syllabus) is line-oriented.'),
  C('tr','Text','Translate, delete or squeeze characters from standard input.','tr [options] SET1 [SET2]',[['-d','delete SET1'],['-s','squeeze repeated SET1'],['-c','complement SET1'],['[:lower:]','character classes'],['A-Z a-z','ranges']],[['tr a-z A-Z < file','uppercase'],["tr -d '0-9' < file",'delete digits'],["tr -s ' ' < file",'squeeze spaces']],'tr reads stdin; it does not take a filename argument. Redirect or pipe.','HIGH'),
  C('uniq','Text','Report or remove adjacent duplicate lines.','uniq [options] [input [output]]',[['-c','prefix occurrence count'],['-d','only repeated groups'],['-u','only unique groups'],['-i','ignore case'],['-f N','skip N fields'],['-s N','skip N characters']],[['sort names | uniq','distinct names'],['sort names | uniq -c','frequencies'],['sort designations | uniq -u','not repeated']],'Only adjacent lines are compared—usually sort first.','PYQ'),
  C('wc','Text','Count lines, words, bytes or characters.','wc [options] [file...]',[['-l','newline count'],['-w','word count'],['-c','byte count'],['-m','character count'],['-L','longest line length']],[['wc file','lines words bytes'],['wc -l < file','only count, no filename'],['grep -c pattern file','matching lines directly']]),
  C('tee','Text','Copy standard input to stdout and one or more files.','tee [options] [file...]',[['-a','append instead of overwrite'],['-i','ignore interrupt signal']],[['ls | tee listing','display and save'],['date | tee -a log','append and display']],'tee without -a truncates target. Useful mid-pipeline.'),
  C('ps','Process','Display a snapshot of processes.','ps [options]',[['ps','same-terminal processes'],['-e / -A','all processes'],['-f','full format'],['-u USER','user-oriented selection'],['-p PID','select PID'],['-o FIELDS','custom columns'],['aux','BSD-style all detailed']],[['ps -ef','all, full format'],['ps aux','CPU/memory view'],['ps -p $$ -o pid,ppid,tty,stat,cmd','current shell']],'TTY ? means no controlling terminal; ps is a snapshot.','PYQ'),
  C('jobs','Process','List jobs managed by the current shell.','jobs [-l|-p|-r|-s]',[['-l','include PIDs'],['-p','PIDs only'],['-r','running jobs'],['-s','stopped jobs']],[['jobs -l','job numbers and PIDs']],'Job %1 is shell-local; PID is system-wide.'),
  C('fg','Process','Continue a job in foreground.','fg [%job]',[],[['fg','current job'],['fg %2','job 2']],'Foreground receives terminal input.'),
  C('bg','Process','Continue a stopped job in background.','bg [%job]',[],[['Ctrl+Z','stop foreground first'],['bg %1','continue job 1 in background']],'Append & when starting a command to background it immediately.'),
  C('kill','Process','Send a signal to process PID or shell job.','kill [options] PID|%job...', [['-l','list signals'],['-TERM / -15','polite termination; default'],['-KILL / -9','force; cannot be handled'],['-STOP','stop process'],['-CONT','continue process']],[['kill 1234','SIGTERM'],['kill -9 1234','last resort'],['kill $!','last background process'],['kill %1','shell job 1']],'kill does not necessarily “kill”; it sends a signal. Try TERM before KILL.','PYQ'),
  C('sleep','Process','Pause for a duration.','sleep NUMBER[SUFFIX]',[['s','seconds (default)'],['m','minutes'],['h','hours'],['d','days']],[['sleep 5','five seconds'],['sleep 2m','two minutes'],['sleep 300 &','background timer']]),
  C('at','Schedule','Queue commands once at a specified time.','at [options] TIME',[['-l','list jobs (atq)'],['-r JOB','remove job (atrm)'],['-c JOB','display queued commands'],['-f FILE','read job from file']],[['echo "backup.sh" | at 10pm','one-time 10 PM'],['at now + 2 hours','interactive entry; Ctrl+D'],['at -l','list']],'at uses a clock time; batch waits for suitable load.','HIGH'),
  C('batch','Schedule','Queue a one-time job to run when system load is low enough.','batch [-f file] [time]',[['-f FILE','read commands from file']],[['echo "large-task" | batch','run when load permits']],'No exact start guarantee; requires atd service.','PYQ'),
  C('crontab','Schedule','Install, edit, list or remove recurring cron schedules.','crontab [options]',[['-e','edit current crontab'],['-l','list'],['-r','remove (dangerous)'],['-i','confirm before -r'],['-u USER','operate for user; privileged']],[['crontab -e','edit'],['crontab -l','list'],['*/10 * * * * command','every ten minutes']],'Five fields: minute hour day month weekday. Cron daemon executes recurring jobs.','PYQ'),
  C('nano','Editor','Simple terminal text editor.','nano [options] file',[['Ctrl+O','write/save'],['Ctrl+X','exit'],['Ctrl+W','search'],['Ctrl+K','cut line'],['Ctrl+U','paste'],['-l','show line numbers']],[['nano script.sh','edit script']],'Caret notation ^ means Ctrl.'),
  C('vi','Editor','Modal standard screen editor.','vi file',[['i / a','insert before / append after cursor'],['Esc','return to normal mode'],[':w','save'],[':q','quit'],[':wq','save and quit'],[':q!','quit discarding'],['dd / yy / p','delete line / yank / paste'],['/pat','search forward']],[['vi script.sh','open'],['Esc :wq Enter','save and exit']],'Commands behave differently in normal and insert modes.'),
  C('expr','Scripting','Evaluate integer or string expression and print result.','expr expression',[['+ - / %','arithmetic'],['\\*','multiply; escape *'],['= != < <= > >=','comparison; shell quoting may be needed'],['length STRING','string length'],['substr STRING POS LEN','substring']],[['expr 5 + 3','8'],['expr 5 \\* 3','15'],['x=$(expr "$a" + 1)','capture result']],'Spaces between every operand/operator are mandatory. $(( )) is preferred.','PYQ'),
  C('test / [ ]','Scripting','Evaluate file, numeric and string conditions using exit status.','test EXPRESSION | [ EXPRESSION ]',[['-f / -d / -e','regular / directory / exists'],['-r / -w / -x','access tests'],['-eq -ne -lt -le -gt -ge','integer comparisons'],['-z / -n','empty / nonempty string'],['= / !=','string equality/inequality']],[['[ -f "$1" ]','regular file'],['[ "$n" -ge 40 ]','numeric'],['[ -n "$name" ]','nonempty']],'Spaces after [ and before ] are required; quote variables.'),
  C('grep','Advanced','Print lines matching a basic regular expression.','grep [options] PATTERN [file...]',[['-i','ignore case'],['-v','nonmatching lines'],['-n','line numbers'],['-c','matching-line count'],['-l','matching filenames'],['-w / -x','whole word / whole line'],['-o','only matched text'],['-r','recursive'],['-E / -F','extended regex / fixed string']],[['grep -in "error" log','case-insensitive with numbers'],['grep "pat$" file','pattern at line end'],['grep -v "^#" file','exclude comments']],'Quote regex to stop shell expansion. -c counts lines, not occurrences.','PYQ'),
  C('egrep','Advanced','Legacy name for grep using extended regular expressions.','egrep [options] PATTERN [file...]',[['Equivalent','grep -E'],['ERE','supports + ? | ( ) without BRE escapes']],[['egrep "^(yes|no)$" file','alternation'],['grep -E "[0-9]+" file','one or more digits']],'Prefer grep -E in new work.'),
  C('fgrep','Advanced','Legacy name for fixed-string grep; no regex interpretation.','fgrep [options] STRING [file...]',[['Equivalent','grep -F'],['-f FILE','read many fixed patterns']],[['fgrep "a.b" file','literal dot'],['grep -F "[x]" file','literal brackets']],'Prefer grep -F in new work.'),
  C('sed','Advanced','Stream editor for substitution, deletion, selection, insertion and output.','sed [options] script [file...]',[['-n','suppress automatic printing'],['-e SCRIPT','multiple scripts'],['-f FILE','script file'],['-i[SUFFIX]','edit in place; optional backup'],['s/a/b/g','substitute all per line'],['d / p','delete / print'],['i\\ / a\\','insert before / append after']],[['sed "s/admin/account/g" emp','replace'],['sed -n "3,5p" file','lines 3–5'],['sed "10,$d" emp','delete 10 to last'],['sed "s/^/  /" file','prefix spaces']],'Without -n, p causes duplicate printing. Without -i/redirection, source is unchanged.','PYQ')
];

const labs = [
 {title:'Build and inspect a directory tree',level:'FOUNDATION',question:'Create project/{src,docs,backup}, create empty src/main.sh, then display two levels including permissions.',solution:`mkdir -p project/{src,docs,backup}
touch project/src/main.sh
tree -p -L 2 project`,steps:['mkdir -p creates parent and brace-expanded children.','touch creates an empty file.','tree -p -L 2 shows permissions to depth two.'],note:'If tree is unavailable: ls -lR project.'},
 {title:'Permission conversion',level:'HIGH-YIELD',question:'Give owner rwx, group r-x and others no permissions to run.sh, first numerically and then symbolically.',solution:`chmod 750 run.sh
chmod u=rwx,g=rx,o= run.sh`,steps:['Owner 4+2+1 = 7.','Group 4+0+1 = 5.','Others 0; symbolic = sets exactly.'],note:'Verify with ls -l run.sh → -rwxr-x---.'},
 {title:'Safe file removal',level:'PYQ',question:'Delete note only after rm asks you to confirm. Also show how to remove a file literally named -note.',solution:`rm -i note
rm -i -- -note`,steps:['-i requests confirmation.','-- ends option parsing, so -note is a filename.'],note:'October 2025 directly asks safe deletion.'},
 {title:'Append item master record',level:'MAR 2026',question:'Write a Bash script that inputs item number and item name and appends a pipe-delimited record to item_mast.',solution:`#!/bin/bash
read -r -p "Item number: " itemno
read -r -p "Item name: " name
printf '%s|%s\n' "$itemno" "$name" >> item_mast
echo "Record inserted."`,steps:['read -r safely captures input.','printf makes an exact record.','>> appends without destroying existing records.'],note:'Use quotes so item names containing spaces remain one value.'},
 {title:'Unique employee designations',level:'MAR 2026',question:'From pipe-delimited emp, display designations that occur exactly once.',solution:`cut -d'|' -f3 emp | sort | uniq -u`,steps:['cut extracts designation field 3.','sort places equal designations together.','uniq -u emits groups occurring once.'],note:'uniq without sort only detects adjacent duplicates.'},
 {title:'Copy manager records',level:'MAR 2026',question:'Copy all manager records from emp to mlist, ignoring case.',solution:`grep -i '|manager|' emp > mlist`,steps:['grep -i selects case-insensitively.','Including delimiters targets the full field.','> creates or replaces mlist.'],note:'Use >> only if the question says append.'},
 {title:'Replace department safely',level:'MAR 2026',question:'Show emp with department admin replaced by account without accidentally changing administrator.',solution:`sed 's/|admin|/|account|/g' emp`,steps:['s performs substitution.','Field delimiters make the match exact.','g handles every occurrence on a line.'],note:'To save: sed ... emp > emp.new.'},
 {title:'Delete line 10 to the end',level:'MAR 2026',question:'Display emp after deleting records from line 10 through the last line.',solution:`sed '10,$d' emp`,steps:['10,$ is the address range.','$ is the final input line.','d deletes addressed pattern spaces.'],note:'The original file remains unchanged unless -i or output replacement is used.'},
 {title:'Prefix every line',level:'OCT 2025',question:'Add exactly two spaces before every line of emp.lst.',solution:`sed 's/^/  /' emp.lst`,steps:['^ is start-of-line position.','Substitution inserts two spaces there.'],note:'This reconstructs the truncated October MCQ.'},
 {title:'Count department frequency',level:'PIPELINE',question:'For pipe-delimited emp, print each department and its employee count, highest count first.',solution:`cut -d'|' -f4 emp | sort | uniq -c | sort -nr`,steps:['Extract field 4.','Group equal values by sorting.','uniq -c prefixes counts.','Numeric reverse sort puts largest first.']},
 {title:'Salary ranking',level:'PIPELINE',question:'Sort complete employee records by numeric salary (field 6) from highest to lowest.',solution:`sort -t'|' -k6,6nr emp`,steps:['-t defines the pipe separator.','-k6,6 limits key to field 6.','n numeric; r reverse.'],note:'Without n, 90000 and 100000 sort lexically.'},
 {title:'Process and last background PID',level:'PYQ',question:'Start a five-minute sleep in background, print its PID, inspect it, then terminate it politely.',solution:`sleep 5m &
echo "$!"
ps -p "$!" -o pid,ppid,tty,stat,cmd
kill "$!"`,steps:['& starts a background job.','$! is its PID.','ps selects and formats it.','kill sends SIGTERM by default.'],note:'Do not use $$; that is the shell PID.'},
 {title:'One-time and recurring jobs',level:'SCHEDULING',question:'Schedule backup.sh once at 10 PM, then show the cron entry for weekdays at 6:30 AM.',solution:`echo '/home/me/backup.sh' | at 10:00 PM
# crontab -e
30 6 * * 1-5 /home/me/backup.sh`,steps:['at queues one clock-time job.','Cron fields are minute hour day month weekday.','1-5 means Monday through Friday.'],note:'Use absolute paths under cron.'},
 {title:'File test script',level:'SCRIPT',question:'Write a script taking one argument and reporting whether it is a readable regular file, a directory, or missing.',solution:`#!/bin/bash
if [ "$#" -ne 1 ]; then
  echo "Usage: $0 path"; exit 1
elif [ -f "$1" ] && [ -r "$1" ]; then
  echo "Readable regular file"
elif [ -d "$1" ]; then
  echo "Directory"
else
  echo "Missing or other type"
fi`,steps:['$# validates argument count.','-f and -r test file and readability.','-d tests directory.','Quoted $1 handles spaces.']},
 {title:'Menu with case',level:'SCRIPT',question:'Create a menu where 1 shows date, 2 shows current directory, and every other value prints Invalid.',solution:`#!/bin/bash
printf '1.Date  2.Directory\nChoice: '
read -r choice
case "$choice" in
  1) date ;;
  2) pwd ;;
  *) echo "Invalid" ;;
esac`,steps:['case matches one word against patterns.',';; terminates each arm.','*) is the default case.'],note:'March 2026 MCQ asks the meaning of *).'}
];

const questions = [
 {id:'q-features',marks:5,origin:'MAR 2026',title:'Explain the features of Linux OS.',answer:`<p><b>Definition:</b> Linux is a free, open-source, Unix-like, multiuser and multitasking operating system based on the Linux kernel.</p><ol><li>Open-source and freely redistributable.</li><li>Portable across many hardware architectures.</li><li>Multiuser with separate accounts and permissions.</li><li>Multitasking and multiprocessing.</li><li>Secure ownership, rwx access and process isolation.</li><li>Hierarchical unified filesystem.</li><li>Powerful shells, commands and scripting.</li><li>Strong networking and server support.</li><li>Stable, reliable and highly customizable.</li></ol><p>Thus Linux suits desktops, servers, cloud and embedded systems.</p>`},
 {id:'q-components',marks:5,origin:'OCT 2025',title:'What are the main components of Linux?',answer:`<p>Draw: <code>Applications → Shell/GNU utilities → Kernel → Hardware</code>.</p><ol><li><b>Hardware:</b> CPU, RAM, storage and devices.</li><li><b>Kernel:</b> manages processes, memory, devices, filesystems and networking.</li><li><b>Shell:</b> command interpreter and user interface.</li><li><b>GNU utilities/libraries:</b> standard commands and reusable system functions.</li><li><b>Applications:</b> editors, desktop, browsers and user programs.</li></ol>`},
 {id:'q-fhs',marks:5,origin:'BOTH PAPERS',title:'Explain the Linux directory structure.',answer:`<p>Linux uses one hierarchical tree rooted at <code>/</code>. Explain: <code>/bin</code> essential commands; <code>/sbin</code> administration; <code>/etc</code> configuration; <code>/home</code> user homes; <code>/root</code> root home; <code>/usr</code> applications/shareable data; <code>/var</code> logs and changing data; <code>/tmp</code> temporary; <code>/dev</code> devices; <code>/proc</code> process/kernel virtual data; <code>/boot</code> boot files; <code>/lib</code> essential libraries; <code>/media</code>/<code>/mnt</code> mounts.</p>`},
 {id:'q-redirection',marks:8,origin:'MAR 2026',title:'What is redirection? Explain its types.',answer:`<p>Redirection changes a process’s standard input/output destinations. Standard descriptors are stdin 0, stdout 1 and stderr 2.</p><ul><li><code>&gt;</code> output overwrite: <code>ls &gt; list</code></li><li><code>&gt;&gt;</code> output append: <code>date &gt;&gt; log</code></li><li><code>&lt;</code> input: <code>wc -l &lt; file</code></li><li><code>2&gt;</code> error: <code>cmd 2&gt; errors</code></li><li><code>&gt;all 2&gt;&amp;1</code> combine output and errors</li><li><code>|</code> pipeline: left stdout to right stdin</li><li><code>tee</code> display and save simultaneously</li></ul><p>The shell opens/connects descriptors before launching the command.</p>`},
 {id:'q-process',marks:8,origin:'OCT 2025',title:'Define process. What does ? in the ps TTY column mean?',answer:`<p>A process is a program in execution with a PID, PPID, state, memory, open files, registers and credentials. The kernel schedules it among running, sleeping, stopped and zombie states.</p><p>TTY is the controlling terminal. A question mark <code>?</code> means the process has no controlling terminal, typical of system daemons. It does not mean unknown PID or an error.</p>`},
 {id:'q-atbatch',marks:4,origin:'OCT 2025',title:'How does batch differ from at?',answer:`<p>Both queue a command once and require the <code>atd</code> service. <code>at</code> runs at a user-specified clock time, e.g. <code>at 10pm</code>. <code>batch</code> waits until system load falls below a configured level, so it has no exact start time. Cron differs from both because it schedules recurring work.</p>`},
 {id:'q-expr',marks:8,origin:'OCT 2025',title:'Explain expr with examples.',answer:`<p><code>expr</code> evaluates an expression and prints its integer/string result. Operands and operators require spaces; shell-special operators such as <code>*</code> must be escaped.</p><div class="code-block">expr 8 + 2       # 10
expr 8 \* 2      # 16
expr 9 % 2       # 1
x=$(expr "$a" + "$b")
expr length "$name"</div><p><code>$((a+b))</code> is modern shell arithmetic and is clearer because normal operator syntax works.</p>`},
 {id:'q-sedreplace',marks:8,origin:'OCT 2025',title:'Explain replacing a word or pattern using sed.',answer:`<p>Syntax: <code>sed 's/pattern/replacement/flags' file</code>. By default only the first match on each line is replaced and output goes to stdout.</p><div class="code-block">sed 's/linux/Linux/' file       # first per line
sed 's/linux/Linux/g' file      # every occurrence
sed '3s/old/new/g' file         # line 3
sed '/admin/s/old/new/g' file   # matching lines
sed -i.bak 's/old/new/g' file   # edit with backup</div><p><code>&amp;</code> in replacement means the matched text; addresses restrict affected lines.</p>`},
 {id:'q-permdiff',marks:1,origin:'MAR 2026',title:'Difference between relative and absolute permissions?',answer:`<p>Relative/symbolic mode changes selected bits using <code>u,g,o</code> and <code>+,-,=</code>, e.g. <code>chmod go-w note</code>. Absolute/numeric mode sets the complete permissions using octal r=4,w=2,x=1, e.g. <code>chmod 754 note</code>.</p>`},
 {id:'q-passwd',marks:1,origin:'MAR 2026',title:'Purpose of /etc/passwd?',answer:`<p>It stores one public account record per line: login name, password placeholder, UID, GID, comment, home and login shell. Password hashes are normally in protected <code>/etc/shadow</code>.</p>`},
 {id:'q-null',marks:1,origin:'MAR 2026',title:'Characteristic of /dev/null?',answer:`<p>It is a special character device that discards all written data and returns EOF on reading—the “bit bucket.”</p>`},
 {id:'q-cron',marks:1,origin:'MAR 2026',title:'Function of the cron daemon?',answer:`<p>It runs recurring commands at times defined in system or user crontabs, checking schedules every minute.</p>`},
 {id:'q-shell',marks:4,origin:'PROBABLE',title:'What is a shell? Compare Bash, Zsh and Dash.',answer:`<p>A shell interprets commands, performs expansion/redirection, starts programs and provides scripting. Bash is widespread and feature-rich; Zsh adds advanced completion/globbing and customization; Dash is small, fast and POSIX-focused for system <code>sh</code> scripts, without many Bash extensions.</p>`},
 {id:'q-files',marks:4,origin:'PROBABLE',title:'Explain Linux file types.',answer:`<p><code>ls -l</code> first character identifies: <code>-</code> regular, <code>d</code> directory, <code>l</code> symbolic link, <code>c</code> character device, <code>b</code> block device, <code>p</code> FIFO and <code>s</code> socket. Regular files may contain text or binary data.</p>`},
 {id:'q-pipe',marks:4,origin:'PROBABLE',title:'Explain pipe with an example.',answer:`<p>A pipe <code>|</code> connects stdout of the left command to stdin of the right command, allowing filters to form a pipeline without temporary files. Example: <code>cut -d: -f7 /etc/passwd | sort | uniq -c</code> counts login shells. Each stage runs as a process and transforms the stream.</p>`},
 {id:'q-umask',marks:4,origin:'PROBABLE',title:'Explain umask with examples.',answer:`<p>Umask specifies permission bits removed from creation defaults. Regular files begin with 666; directories with 777. With mask 022, files get 644 and directories 755. With 077, files get 600 and directories 700. <code>umask</code> displays and <code>umask -S</code> shows symbolic form.</p>`},
 {id:'q-grep',marks:4,origin:'PROBABLE',title:'Differentiate grep, egrep and fgrep.',answer:`<p><code>grep</code> uses basic regex; <code>egrep</code>/<code>grep -E</code> uses extended regex with <code>+ ? | ( )</code>; <code>fgrep</code>/<code>grep -F</code> treats patterns as fixed literal strings. All select matching lines; modern scripts prefer <code>grep -E</code> and <code>grep -F</code>.</p>`},
 {id:'q-loop',marks:5,origin:'PROBABLE',title:'Explain shell loop structures.',answer:`<p><code>for</code> iterates over a list; <code>while</code> repeats while a condition succeeds; <code>until</code> repeats while it fails. <code>break</code> exits and <code>continue</code> skips an iteration.</p><div class="code-block">for f in *.txt; do echo "$f"; done
i=1
while [ "$i" -le 5 ]; do echo "$i"; i=$((i+1)); done</div>`},
 {id:'q-command2',marks:4,origin:'MAR 2026',title:'Explain ls, touch, chmod and head (prepare any two).',answer:`<p><b>ls:</b> lists entries; <code>ls -lah</code> includes hidden long human-readable details. <b>touch:</b> creates empty files or updates timestamps; <code>touch -c file</code> avoids creation. <b>chmod:</b> changes mode; <code>chmod u+x a</code> or <code>chmod 750 a</code>. <b>head:</b> prints first ten lines; <code>head -n 5 file</code> prints five.</p>`},
 {id:'q-scriptitem',marks:8,origin:'MAR 2026',title:'Script: input itemno/name and insert into item_mast.',answer:`<div class="code-block">#!/bin/bash
read -r -p "Item number: " itemno
read -r -p "Item name: " name
printf '%s|%s\n' "$itemno" "$name" >> item_mast
echo "Inserted"</div><p><code>&gt;&gt;</code> appends. Quotes preserve spaces and <code>printf</code> controls the record format.</p>`}
];

const quizData = [
 ['Which command prints the current working directory?',['cd','pwd','ls','path'],1,'pwd prints the absolute current directory.'],
 ['Which regex matches pat at the end of a line?',['^pat','$pat','pat$','[pat]$'],2,'$ is the end-of-line anchor when placed after pat.'],
 ['What does $! contain?',['Current shell PID','Last exit code','Last background process PID','Argument count'],2,'$! is the PID of the most recently started background process.'],
 ['In a case statement, *) normally means:',['Any one character','Default case','End case','Comment'],1,'* matches any word and acts as the catch-all/default arm.'],
 ['Which directory contains device files?',['/etc/dev','/usr/dev','/proc/device','/dev'],3,'/dev contains character and block device nodes.'],
 ["Remove write permission from group and others on note:",['chmod go+w note','chmod go-w note','chmod a-w note','chmod 555 note'],1,'go-w removes w only from group and others.'],
 ['Correct standard command to create an empty new file:',['create file','touch file','cat file','more file'],1,'touch creates the file if absent.'],
 ["sed option that suppresses automatic printing:",['-p','-n','-s','-q'],1,'-n disables default output; selected lines can use p.'],
 ['Add two spaces before each line:',["sed 's/$/  /' f","sed 's/^/  /' f","sed '2s/^/ /' f","sed -n 'p' f"],1,'^ is the start-of-line position.'],
 ['Safe interactive removal is:',['rm -f file','rm -r file','rm -i file','rmdir file'],2,'-i asks before removal.'],
 ['A process is:',['A file on disk only','A program in execution','A user account','A shell variable'],1,'A running instance plus execution state/resources.'],
 ['TTY ? in ps means:',['Unknown command','Root process','No controlling terminal','Stopped process'],2,'Daemons commonly have no controlling terminal.'],
 ['batch differs from at because batch:',['Repeats daily','Runs when load permits','Runs at exact time','Requires cron'],1,'batch queues one-time work for suitable system load.'],
 ['With umask 022, normal new file mode is:',['777','755','666','644'],3,'Files start at 666; mask removes group/other write.'],
 ['Which prints designations occurring exactly once?',["cut -d'|' -f3 emp | uniq -u","cut -d'|' -f3 emp | sort | uniq -u","uniq -c emp","sort -u emp"],1,'uniq needs equal records adjacent, so sort first.'],
 ['Which redirects stderr to errors?',['cmd > errors','cmd < errors','cmd 2> errors','cmd | errors'],2,'Descriptor 2 is standard error.'],
 ['Which appends rather than truncates?',['>','>>','<','|'],1,'>> opens output in append mode.'],
 ['Which test checks a directory?',['[ -f "$x" ]','[ -d "$x" ]','[ -e "$x" ]','[ -x "$x" ]'],1,'-d means directory.'],
 ['Which comparison is numeric greater-than in test?',['>','-gt','-geq','gt'],1,'Use -gt for integers within [ ].'],
 ['Which command converts lowercase to uppercase?',['tr a-z A-Z','cut a-z A-Z','sort -u','sed -n'],0,'tr translates characters from set 1 to set 2.'],
 ['uniq compares:',['All lines globally','Only adjacent lines','Only numeric fields','Files bytewise'],1,'Sort before uniq when duplicates are not already adjacent.'],
 ['What is /etc/passwd used for?',['Password hashes only','Public user account records','Process list','Device configuration'],1,'Hashes are usually in /etc/shadow; passwd stores account fields.'],
 ['/dev/null does what on write?',['Stores temporary data','Prints data','Discards data','Encrypts data'],2,'It discards all bytes written.'],
 ['Which cron entry means weekdays at 06:30?',['6 30 * * 1-5','30 6 * * 1-5','30 * 6 * 1-5','1-5 6 30 * *'],1,'Fields are minute, hour, day, month, weekday.'],
 ['Which grep form searches fixed literal text?',['grep -E','grep -F','grep -v','grep -r'],1,'-F (fgrep) disables regex interpretation.']
];

const revisionSections = [
 {title:'Past-paper heat map',items:['🔥 Directory structure: both papers, 5 marks','🔥 sed: MCQ + long practical in both papers','🔥 Process / ps TTY ?: October long question','🔥 Redirection: March 8-mark option','🔥 Features/components: 5 marks across both papers','🔥 Permissions/chmod: MCQ, short answer and command explanation','🔥 expr, at vs batch, grep anchors, $!, case *)']},
 {title:'Permission decoder',items:['r=4, w=2, x=1; order is owner · group · others','7=rwx, 6=rw-, 5=r-x, 4=r--, 0=---','754 = rwxr-xr--; 640 = rw-r-----','Symbolic: chmod go-w note; numeric: chmod 750 file','Defaults: file 666, directory 777; umask removes bits']},
 {title:'Regex vs shell glob',items:['Regex ^ start, $ end, . one char, [ ] set, [^ ] not, * repeats previous','ERE adds + one-or-more, ? optional, | OR, ( ) group','Shell glob: * any filename chars, ? one filename char, [ ] one set char','Quote regex: grep "pat$" file']},
 {title:'Special parameters',items:['$0 script · $1 first arg · $# count · "$@" all args','$? previous status (0 success) · $$ shell PID · $! last background PID','Command substitution: $(command) · arithmetic: $((a+b))']},
 {title:'Redirection in 30 seconds',items:['0 stdin · 1 stdout · 2 stderr','> overwrite · >> append · < input · 2> error','cmd >all 2>&1 combines output and error','| connects stdout to stdin · tee displays and saves']},
 {title:'sed patterns to memorize',items:["sed 's/old/new/g' file — replace all","sed -n '3,5p' file — print lines 3 to 5","sed '10,$d' file — delete 10 to last","sed 's/^/  /' file — prefix 2 spaces","sed '/manager/w mlist' emp — write matches"]},
 {title:'Employee-file toolkit',items:["cut -d'|' -f3 emp | sort | uniq -u","grep -i '|manager|' emp > mlist","sort -t'|' -k6,6nr emp","cut -d'|' -f4 emp | sort | uniq -c | sort -nr"]},
 {title:'One-line distinctions',items:['Kernel manages resources; shell interprets commands.','Program is passive file; process is executing instance.','Absolute path begins /; relative path starts from current directory.','at = once at clock time; batch = once when load is low; cron = recurring.','grep = BRE; grep -E/egrep = ERE; grep -F/fgrep = fixed string.','rm removes files/trees; rmdir removes empty directories.','who lists logged sessions; whoami prints effective user.']}
];

const state = {
  view:'dashboard', unit:1, commandFilter:'All', questionFilter:'All', selectedLab:0,
  completed:new Set(JSON.parse(localStorage.getItem('linux501-completed') || '[]')),
  bookmarks:new Set(JSON.parse(localStorage.getItem('linux501-bookmarks') || '[]')),
  labDone:new Set(JSON.parse(localStorage.getItem('linux501-labs') || '[]')),
  quizIndex:0, quizAnswers:[], quizStarted:false, quizFinished:false
};

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const esc = text => String(text).replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
const plain = html => { const d=document.createElement('div'); d.innerHTML=html; return d.textContent.replace(/\s+/g,' ').trim(); };
const save = () => {
  localStorage.setItem('linux501-completed',JSON.stringify([...state.completed]));
  localStorage.setItem('linux501-bookmarks',JSON.stringify([...state.bookmarks]));
  localStorage.setItem('linux501-labs',JSON.stringify([...state.labDone]));
  updateProgress();
};
let toastTimer;
function toast(message){ const el=$('#toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),1800); }

function navigate(view){
  state.view=view;
  $$('.view').forEach(v=>v.classList.toggle('active',v.dataset.viewPanel===view));
  $$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===view));
  $('#sidebar').classList.remove('open'); $('#overlay').classList.remove('show'); $('#menuToggle').setAttribute('aria-expanded','false');
  if(view==='bookmarks') renderBookmarks();
  window.scrollTo({top:0,behavior:'smooth'});
}

function updateProgress(){
  const total=unitData.reduce((n,u)=>n+u.topics.length,0)+labs.length;
  const done=state.completed.size+state.labDone.size;
  const pct=Math.round(done/total*100);
  $('#sideProgressLabel').textContent=`${pct}%`; $('#sideProgressBar').style.width=`${pct}%`;
  const ring=$('#dashboardRing'); if(ring){ring.style.setProperty('--progress',`${pct}%`);ring.dataset.label=`${pct}%`;}
  $('#bookmarkCount').textContent=state.bookmarks.size;
}

function renderDashboard(){
  $('#dashboardContent').innerHTML=`
    <div class="hero"><div class="hero-copy"><span class="eyebrow">TOMORROW'S LINUX EXAM · ZERO DISTRACTIONS</span><h1>Learn the command.<br><em>Understand the system.</em></h1><p>Every Course 501 syllabus point, practical pattern, and question type found in your October 2025 and March 2026 papers—nothing from other subjects.</p><div class="hero-actions"><button class="primary-button" data-go="revision">Start priority revision →</button><button class="secondary-button" data-go="learn">Learn from Unit 1</button></div></div>
    <div class="terminal-card"><div class="terminal-bar"><i></i><i></i><i></i><span>student@linux501:~</span></div><div class="terminal-body"><span class="prompt">$</span> cut -d'|' -f3 emp | sort | uniq -u<br><span class="output">analyst<br>clerk<br>director</span><br><span class="prompt">$</span> sed '10,$d' emp<br><span class="output">records 1–9…</span><br><span class="prompt">$</span> echo $!<br><span class="accent">4281</span><br><span class="prompt">$</span> <span class="cursor">▌</span></div></div></div>
    <div class="dashboard-grid"><article class="dashboard-card"><span class="eyebrow">EXAM SIGNAL</span><h3>Highest-return topics</h3><p>Derived from both supplied papers.</p><div class="priority-list"><div class="priority-item"><i>01</i><b>sed + employee-file pipelines</b><span>VERY HIGH</span></div><div class="priority-item"><i>02</i><b>FHS directory structure</b><span>BOTH</span></div><div class="priority-item"><i>03</i><b>Processes, jobs, $! and TTY</b><span>HIGH</span></div><div class="priority-item"><i>04</i><b>Redirection + shell scripting</b><span>8 MARKS</span></div><div class="priority-item"><i>05</i><b>Permissions + umask</b><span>REPEAT</span></div></div></article>
    <article class="dashboard-card"><span class="eyebrow">YOUR COVERAGE</span><h3>Course progress</h3><div class="score-ring" id="dashboardRing" data-label="0%"></div><button class="secondary-button" data-go="learn">Continue learning</button></article>
    <article class="dashboard-card"><span class="eyebrow">EXAM BLUEPRINT</span><h3>25-mark theory</h3><p>Pattern visible in supplied papers.</p><div class="priority-list"><div class="priority-item"><i>A</i><b>4 MCQ + 4 short</b><span>8</span></div><div class="priority-item"><i>B</i><b>5-mark theory + 2 commands</b><span>9</span></div><div class="priority-item"><i>C</i><b>Any 2 of 3 long answers</b><span>8</span></div></div><button class="secondary-button" data-go="quiz">Take mock test</button></article></div>`;
  $$('[data-go]', $('#dashboardContent')).forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.go)));
  updateProgress();
}

function renderLearn(){
  $('#unitTabs').innerHTML=unitData.map(u=>`<button class="unit-tab ${u.id===state.unit?'active':''}" role="tab" aria-selected="${u.id===state.unit}" data-unit="${u.id}">Unit ${u.id} · ${u.title}</button>`).join('');
  const unit=unitData.find(u=>u.id===state.unit);
  const done=unit.topics.filter(t=>state.completed.has(`topic:${t.id}`)).length;
  $('#learnContent').innerHTML=`<div class="unit-hero"><div><span class="unit-no">UNIT ${unit.id} / 4</span><h2>${unit.title}</h2><p>${unit.subtitle}</p></div><div class="unit-meter"><div class="progress-label"><span>Completed</span><strong>${done}/${unit.topics.length}</strong></div><div class="progress-track"><span style="width:${done/unit.topics.length*100}%"></span></div></div></div><div class="topic-list">${unit.topics.map((t,i)=>`<article class="topic-card ${i===0?'open':''}" data-topic="${t.id}"><button class="topic-head"><span class="topic-index">${t.id}</span><span class="topic-title">${t.title}</span><span class="topic-marks">${t.marks}</span><span class="topic-chevron">⌄</span></button><div class="topic-body">${t.body}<div class="complete-row"><button class="complete-button ${state.completed.has(`topic:${t.id}`)?'done':''}" data-complete="topic:${t.id}">${state.completed.has(`topic:${t.id}`)?'✓ Learned':'Mark as learned'}</button></div></div></article>`).join('')}</div>`;
  $$('.unit-tab').forEach(b=>b.addEventListener('click',()=>{state.unit=Number(b.dataset.unit);renderLearn();}));
  $$('.topic-head').forEach(b=>b.addEventListener('click',()=>b.closest('.topic-card').classList.toggle('open')));
  $$('[data-complete]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const id=b.dataset.complete;state.completed.has(id)?state.completed.delete(id):state.completed.add(id);save();renderLearn();toast(state.completed.has(id)?'Topic marked learned':'Topic reopened');}));
}

function renderCommands(){
  const cats=['All',...new Set(commandData.map(c=>c.category))];
  $('#commandFilters').innerHTML=cats.map(c=>`<button class="filter-pill ${state.commandFilter===c?'active':''}" data-cat="${c}">${c}</button>`).join('');
  const q=$('#commandSearch').value.trim().toLowerCase();
  const filtered=commandData.filter(c=>(state.commandFilter==='All'||c.category===state.commandFilter)&&(!q||[c.name,c.purpose,c.syntax,c.category,c.options.flat().join(' '),c.examples.flat().join(' ')].join(' ').toLowerCase().includes(q)));
  $('#commandGrid').innerHTML=filtered.map(c=>`<button class="command-card" data-command="${esc(c.name)}"><span class="command-name">${esc(c.name)}</span><span class="command-category">${c.category}</span><p>${c.purpose}</p><div class="syntax-preview">$ ${esc(c.syntax)}</div>${c.priority?`<span class="priority-dot">★ ${c.priority}</span>`:''}</button>`).join('');
  $('#commandEmpty').classList.toggle('hidden',filtered.length>0);
  $$('.filter-pill',$('#commandFilters')).forEach(b=>b.addEventListener('click',()=>{state.commandFilter=b.dataset.cat;renderCommands();}));
  $$('.command-card').forEach(b=>b.addEventListener('click',()=>openCommand(b.dataset.command)));
}

function openCommand(name){
  const c=commandData.find(x=>x.name===name); if(!c)return;
  const id=`command:${c.name}`;
  $('#commandDialogContent').innerHTML=`<div class="dialog-content"><span class="command-category">${c.category}</span><h2 class="dialog-command" id="dialogTitle">${esc(c.name)}</h2><p class="dialog-subtitle">${c.purpose}</p><button class="bookmark-toggle ${state.bookmarks.has(id)?'saved':''}" data-bookmark="${esc(id)}">★ ${state.bookmarks.has(id)?'Saved':'Save for revision'}</button><h3>Syntax</h3><div class="code-block"><span class="cmd">$ ${esc(c.syntax)}</span></div>${c.options.length?`<h3>Exam-relevant options / forms</h3><table class="option-table">${c.options.map(o=>`<tr><td>${esc(o[0])}</td><td>${esc(o[1])}</td></tr>`).join('')}</table>`:''}<h3>Examples</h3>${c.examples.map(e=>`<div class="example-row"><code>$ ${esc(e[0])}</code><span>${esc(e[1])}</span></div>`).join('')}${c.trap?`<div class="warning-box"><strong>Exam trap / safety</strong>${esc(c.trap)}</div>`:''}</div>`;
  const dialog=$('#commandDialog'); dialog.showModal();
  $('[data-bookmark]',dialog).addEventListener('click',e=>{toggleBookmark(e.currentTarget.dataset.bookmark);openCommandRefresh(c);});
}
function openCommandRefresh(c){ $('#commandDialog').close(); openCommand(c.name); }

function renderLabs(){
  $('#labList').innerHTML=labs.map((l,i)=>`<button class="lab-item ${i===state.selectedLab?'active':''}" data-lab="${i}"><span class="lab-item-num">${String(i+1).padStart(2,'0')}</span><span><strong>${l.title}</strong><span>${l.level}</span></span><span class="done-mark">${state.labDone.has(i)?'✓':''}</span></button>`).join('');
  const labIndex=state.selectedLab, l=labs[labIndex], session=getTerminalSession(labIndex), progress=terminalChallengeProgress(session);
  const transcript=session.transcript.length?session.transcript.map(entry=>`<div class="terminal-line ${entry.kind}">${entry.kind==='command'?`<span class="terminal-prompt">student@linux501:${entry.cwd==='/home/student'?'~':entry.cwd}$</span> `:''}${esc(entry.text)}</div>`).join(''):`<div class="terminal-welcome"><strong>Linux 501 practice shell</strong><br>Virtual home: /home/student · Seeded files: emp, emp.lst, run.sh, note, -note<br>Type <b>help</b> for commands. Solve the challenge below; output is simulated safely in your browser.</div>`;
  const revealedHints=labHints[labIndex].slice(0,session.hintIndex);
  $('#labPanel').innerHTML=`
    <div class="lab-challenge-head"><div><span class="difficulty">${l.level}</span><h2>Lab ${labIndex+1}: ${l.title}</h2></div><span class="challenge-state ${state.labDone.has(labIndex)?'complete':''}">${state.labDone.has(labIndex)?'✓ Complete':`${progress.done}/${progress.total} checks`}</span></div>
    <p class="lab-question">${l.question}</p>${l.dataset?`<div class="dataset">${esc(l.dataset)}</div>`:''}
    <div class="challenge-meter"><span style="width:${progress.total?progress.done/progress.total*100:0}%"></span></div>
    <div class="play-terminal" aria-label="Interactive Linux practice terminal">
      <div class="play-terminal-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><strong>student@linux501: ${session.cwd==='/home/student'?'~':session.cwd}</strong><span>SAFE SIMULATOR</span></div>
      <div class="terminal-screen" id="terminalScreen" aria-live="polite">${transcript}</div>
      <form class="terminal-entry" id="terminalForm"><label for="terminalInput"><span>student@linux501:${session.cwd==='/home/student'?'~':session.cwd}$</span></label><textarea id="terminalInput" rows="1" spellcheck="false" autocomplete="off" aria-label="Linux command" placeholder="Type a Linux command…"></textarea><button type="submit">RUN</button></form>
    </div>
    <div class="terminal-tools"><button class="hint-button" id="labHint">Hint ${Math.min(session.hintIndex+1,3)}/3</button><button class="tool-button" id="terminalReset">Reset terminal</button><button class="tool-button" id="revealSolution">Show model answer</button><span>Enter to run · Shift+Enter for script lines · ↑/↓ history</span></div>
    <div class="hint-stack" id="hintStack">${revealedHints.map((hint,i)=>`<div class="hint-card"><b>Hint ${i+1}</b><span>${hint}</span></div>`).join('')}</div>
    <div class="lab-solution ${session.showAnswer?'visible':''}" id="labSolution"><h3>Model command / script</h3><div class="code-block"><span class="cmd">${esc(l.solution)}</span></div><h3>Why it works</h3><div class="pipeline-steps">${l.steps.map((s,i)=>`<div class="pipeline-step"><b>${i+1}</b><span>${s}</span></div>`).join('')}</div>${l.note?`<div class="exam-box"><strong>Remember</strong>${l.note}</div>`:''}<div class="complete-row"><button class="complete-button ${state.labDone.has(labIndex)?'done':''}" id="labComplete">${state.labDone.has(labIndex)?'✓ Completed':'Mark after reviewing'}</button></div></div>`;

  const screen=$('#terminalScreen'), input=$('#terminalInput');
  const scrollTerminal=()=>{screen.scrollTop=screen.scrollHeight;};
  const giveHint=()=>{if(session.hintIndex<3){session.hintIndex++;renderLabs();setTimeout(()=>{$('#terminalInput')?.focus();},0);}else toast('All hints revealed — try once more or view the model answer.');};
  const runCommand=line=>{
    if(!line.trim())return;
    if(line.trim()==='reset'){terminalSessions.set(labIndex,createTerminalSession(labIndex));renderLabs();return;}
    if(line.trim()==='hint'){giveHint();return;}
    session.commandHistory.push(line.trim());session.historyIndex=session.commandHistory.length;
    session.transcript.push({kind:'command',text:line,cwd:session.cwd});
    const result=executeTerminalLine(line,session);
    if(result.clear)session.transcript=[];
    else if(result.error)session.transcript.push({kind:'error',text:result.error});
    else if(result.out)session.transcript.push({kind:'output',text:result.out});
    const current=terminalChallengeProgress(session);
    if(current.total&&current.done===current.total&&!state.labDone.has(labIndex)){
      state.labDone.add(labIndex);save();session.transcript.push({kind:'success',text:'✓ Challenge complete — every required command pattern passed.'});toast('Practical challenge completed!');
    }
    renderLabs();setTimeout(()=>{const next=$('#terminalInput');next?.focus();const nextScreen=$('#terminalScreen');if(nextScreen)nextScreen.scrollTop=nextScreen.scrollHeight;},0);
  };
  $('#terminalForm').addEventListener('submit',e=>{e.preventDefault();runCommand(input.value);});
  input.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();runCommand(input.value);}
    else if(e.key==='ArrowUp'){e.preventDefault();session.historyIndex=Math.max(0,session.historyIndex-1);input.value=session.commandHistory[session.historyIndex]||'';}
    else if(e.key==='ArrowDown'){e.preventDefault();session.historyIndex=Math.min(session.commandHistory.length,session.historyIndex+1);input.value=session.commandHistory[session.historyIndex]||'';}
    else if(e.key.toLowerCase()==='l'&&e.ctrlKey){e.preventDefault();session.transcript=[];renderLabs();}
  });
  $$('.lab-item').forEach(b=>b.addEventListener('click',()=>{state.selectedLab=Number(b.dataset.lab);renderLabs();}));
  $('#labHint').addEventListener('click',giveHint);
  $('#terminalReset').addEventListener('click',()=>{terminalSessions.set(labIndex,createTerminalSession(labIndex));renderLabs();toast('Terminal reset to the original files');});
  $('#revealSolution').addEventListener('click',()=>{session.showAnswer=!session.showAnswer;renderLabs();setTimeout(()=>$('#labSolution')?.scrollIntoView({behavior:'smooth',block:'nearest'}),0);});
  $('#labComplete').addEventListener('click',()=>{state.labDone.has(labIndex)?state.labDone.delete(labIndex):state.labDone.add(labIndex);save();renderLabs();toast(state.labDone.has(labIndex)?'Lab completed':'Lab reopened');});
  scrollTerminal();
}

function renderQuestions(){
  const filters=['All','PYQ','1 Mark','4–5 Marks','8 Marks','Probable'];
  $('#questionFilters').innerHTML=filters.map(f=>`<button class="filter-pill ${state.questionFilter===f?'active':''}" data-qfilter="${f}">${f}</button>`).join('');
  const filtered=questions.filter(q=>state.questionFilter==='All'||(state.questionFilter==='PYQ'&&q.origin!=='PROBABLE')||(state.questionFilter==='1 Mark'&&q.marks===1)||(state.questionFilter==='4–5 Marks'&&[4,5].includes(q.marks))||(state.questionFilter==='8 Marks'&&q.marks===8)||(state.questionFilter==='Probable'&&q.origin==='PROBABLE'));
  $('#questionList').innerHTML=filtered.map(q=>`<article class="question-card"><div class="question-head" role="button" tabindex="0"><span class="marks-badge">${q.marks} MARK${q.marks>1?'S':''}</span><span><span class="question-title">${q.title}</span><span class="question-origin">${q.origin}</span></span><button class="bookmark-toggle ${state.bookmarks.has(`question:${q.id}`)?'saved':''}" data-bookmark="question:${q.id}" aria-label="Bookmark">★</button><span class="topic-chevron">⌄</span></div><div class="question-answer"><div class="answer-plan"><span>DEFINITION</span><span>KEY POINTS</span><span>EXAMPLE</span></div>${q.answer}</div></article>`).join('');
  $$('.filter-pill',$('#questionFilters')).forEach(b=>b.addEventListener('click',()=>{state.questionFilter=b.dataset.qfilter;renderQuestions();}));
  $$('.question-head').forEach(h=>{
    const toggle=e=>{if(!e.target.closest('[data-bookmark]'))h.closest('.question-card').classList.toggle('open');};
    h.addEventListener('click',toggle);
    h.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.target.closest('[data-bookmark]')){e.preventDefault();toggle(e);}});
  });
  $$('[data-bookmark]',$('#questionList')).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();toggleBookmark(b.dataset.bookmark);renderQuestions();}));
}

function toggleBookmark(id){ state.bookmarks.has(id)?state.bookmarks.delete(id):state.bookmarks.add(id);save();toast(state.bookmarks.has(id)?'Saved for revision':'Bookmark removed'); }

function renderQuiz(){
  const root=$('#quizContent');
  if(!state.quizStarted){root.innerHTML=`<div class="quiz-shell"><div class="quiz-intro"><span class="eyebrow">25 QUESTIONS · EXAM PATTERN</span><h1>Linux 501 mock test</h1><p>Commands, theory traps, regex, scripting and exact past-paper concepts. You can change an answer before moving forward.</p><div class="quiz-features"><span>25 MCQs</span><span>1 mark each</span><span>Instant explanation</span><span>No negative marks</span></div><button class="primary-button" id="startQuiz">Start mock test →</button></div></div>`;$('#startQuiz').addEventListener('click',()=>{state.quizStarted=true;renderQuiz();});return;}
  if(state.quizFinished){const score=state.quizAnswers.reduce((n,a,i)=>n+(a===quizData[i][2]),0);const pct=Math.round(score/quizData.length*100);root.innerHTML=`<div class="quiz-shell"><div class="quiz-result"><span class="eyebrow">MOCK COMPLETE</span><div class="result-score">${score}/25</div><h2>${pct>=80?'Exam ready.':pct>=60?'Good—repair the weak spots.':'Revise high-priority topics now.'}</h2><div class="result-grid"><div><strong>${pct}%</strong><span>ACCURACY</span></div><div><strong>${score}</strong><span>CORRECT</span></div><div><strong>${25-score}</strong><span>TO REVIEW</span></div></div><button class="primary-button" id="retryQuiz">Retry test</button> <button class="secondary-button" id="goRevision">Open revision</button></div></div>`;$('#retryQuiz').addEventListener('click',resetQuiz);$('#goRevision').addEventListener('click',()=>navigate('revision'));return;}
  const i=state.quizIndex, q=quizData[i], selected=state.quizAnswers[i];
  root.innerHTML=`<div class="quiz-shell"><div class="quiz-header"><span>Question ${i+1} / 25</span><div class="quiz-progress"><span style="width:${(i+1)/25*100}%"></span></div><strong>${state.quizAnswers.filter((a,j)=>a===quizData[j][2]).length} correct</strong></div><article class="quiz-question"><span class="eyebrow">${i<10?'PAST-PAPER SIGNAL':'SYLLABUS CHECK'}</span><h2>${esc(q[0])}</h2><div class="quiz-options">${q[1].map((o,j)=>`<button class="quiz-option ${selected===undefined?'':j===q[2]?'correct':selected===j?'wrong':''}" data-answer="${j}"><span class="quiz-letter">${String.fromCharCode(65+j)}</span><span>${esc(o)}</span></button>`).join('')}</div><div id="quizFeedback">${selected===undefined?'':`<div class="${selected===q[2]?'exam-box':'warning-box'}"><strong>${selected===q[2]?'Correct':'Not quite'}</strong>${esc(q[3])}</div>`}</div></article><div class="quiz-footer"><button class="secondary-button" id="quizPrev" ${i===0?'disabled':''}>← Previous</button><button class="primary-button" id="quizNext" ${selected===undefined?'disabled':''}>${i===24?'Finish test':'Next →'}</button></div></div>`;
  $$('.quiz-option').forEach(b=>b.addEventListener('click',()=>{state.quizAnswers[i]=Number(b.dataset.answer);renderQuiz();}));
  $('#quizPrev').addEventListener('click',()=>{if(i>0){state.quizIndex--;renderQuiz();}});
  $('#quizNext').addEventListener('click',()=>{if(state.quizAnswers[i]===undefined)return;if(i===24){state.quizFinished=true;}else state.quizIndex++;renderQuiz();});
}
function resetQuiz(){state.quizIndex=0;state.quizAnswers=[];state.quizStarted=true;state.quizFinished=false;renderQuiz();}

function renderRevision(){
  $('#revisionContent').innerHTML=`<div class="revision-hero"><span class="eyebrow">NIGHT-BEFORE MODE</span><h1>The finite list to remember.</h1><p>Read top to bottom, reproduce commands without looking, then take the mock. This page intentionally prioritizes what your papers actually test.</p><div class="hero-actions"><button class="primary-button" onclick="window.print()">Print revision sheet</button><button class="secondary-button" data-rev-go="quiz">Take 25-mark mock</button></div></div><div class="revision-grid">${revisionSections.map((s,i)=>`<article class="revision-card ${i===0||i===7?'wide':''}"><h3>${s.title}</h3><ul>${s.items.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('')}<article class="revision-card wide"><h3>60-second rapid commands</h3><table class="rapid-table">${[['current directory','pwd'],['hidden long listing','ls -la'],['empty file','touch file'],['rename','mv old new'],['safe remove','rm -i file'],['rwxr-x---','chmod 750 file'],['first/last 5 lines','head -n 5 f · tail -n 5 f'],['field 3, pipe delimiter',"cut -d'|' -f3 f"],['unique-only values','sort f | uniq -u'],['last background PID','$!'],['pattern at line end',"grep 'pat$' f"],['delete 10 to last',"sed '10,$d' f"],['weekday cron 06:30','30 6 * * 1-5 command']].map(r=>`<tr><td>${r[0]}</td><td><code>${esc(r[1])}</code></td></tr>`).join('')}</table></article></div>`;
  $$('[data-rev-go]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.revGo)));
}

function searchAll(query){
  const q=query.trim().toLowerCase(); if(!q)return [];
  const results=[];
  commandData.forEach(c=>{const text=[c.name,c.purpose,c.syntax,c.options.flat().join(' '),c.examples.flat().join(' '),c.trap].join(' ');if(text.toLowerCase().includes(q))results.push({type:'COMMAND',title:c.name,text:c.purpose,action:()=>openCommand(c.name)});});
  unitData.forEach(u=>u.topics.forEach(t=>{const text=`${t.title} ${plain(t.body)}`;if(text.toLowerCase().includes(q))results.push({type:`UNIT ${u.id}`,title:t.title,text:plain(t.body).slice(0,180)+'…',action:()=>{state.unit=u.id;renderLearn();navigate('learn');setTimeout(()=>{const card=$(`[data-topic="${t.id}"]`);if(card){card.classList.add('open');card.scrollIntoView({behavior:'smooth',block:'center'});}},100);}});}));
  questions.forEach(x=>{const text=`${x.title} ${plain(x.answer)}`;if(text.toLowerCase().includes(q))results.push({type:`${x.marks} MARK`,title:x.title,text:plain(x.answer).slice(0,180)+'…',action:()=>{state.questionFilter='All';renderQuestions();navigate('questions');}});});
  return results.slice(0,40);
}
function renderSearch(query){
  const results=searchAll(query); $('#searchSummary').textContent=`${results.length} result${results.length===1?'':'s'} for “${query}”`;
  $('#searchResults').innerHTML=results.length?results.map((r,i)=>`<button class="search-result" data-result="${i}"><span class="result-type">${r.type}</span><span><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></span><span>→</span></button>`).join(''):`<p class="empty-state">No result. Try “chmod”, “redirection”, “sed”, “process”, or “directory”.</p>`;
  $$('[data-result]',$('#searchResults')).forEach(b=>b.addEventListener('click',()=>results[Number(b.dataset.result)].action()));
}
function renderBookmarks(){
  const items=[];
  state.bookmarks.forEach(id=>{const [type,key]=id.split(':');if(type==='command'){const c=commandData.find(x=>x.name===key);if(c)items.push({type:'COMMAND',title:c.name,text:c.purpose,action:()=>openCommand(c.name)});}else{const q=questions.find(x=>x.id===key);if(q)items.push({type:`${q.marks} MARK`,title:q.title,text:plain(q.answer).slice(0,180)+'…',action:()=>{navigate('questions');}});}});
  $('#bookmarkResults').innerHTML=items.length?items.map((r,i)=>`<button class="search-result" data-bookmark-result="${i}"><span class="result-type">${r.type}</span><span><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></span><span>→</span></button>`).join(''):`<p class="empty-state">No bookmarks yet. Open any command or exam answer and select ★.</p>`;
  $$('[data-bookmark-result]').forEach(b=>b.addEventListener('click',()=>items[Number(b.dataset.bookmarkResult)].action()));
}

function applyTheme(theme, persist=true){
  const normalized=theme==='dark'?'dark':'light';
  document.documentElement.dataset.theme=normalized;
  document.documentElement.style.colorScheme=normalized;
  const button=$('#themeToggle');
  if(button){
    const dark=normalized==='dark';
    button.textContent=dark?'☀':'☾';
    button.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
    button.title=dark?'Switch to light theme':'Switch to dark theme';
    button.setAttribute('aria-pressed',String(dark));
  }
  if(persist)localStorage.setItem('linux501-theme',normalized);
}

function initTheme(){
  const initial=document.documentElement.dataset.theme||'light';
  applyTheme(initial,false);
  $('#themeToggle').addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
}

function init(){
  initTheme();
  $('#commandCount').textContent=commandData.length;$('#commandHeadingCount').textContent=commandData.length;$('#labCount').textContent=labs.length;$('#labHeadingCount').textContent=labs.length;
  $$('.nav-item').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.view)));
  $$('[data-view-target]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.viewTarget)));
  $('#bookmarkButton').addEventListener('click',()=>navigate('bookmarks'));
  $('#menuToggle').addEventListener('click',()=>{const open=$('#sidebar').classList.toggle('open');$('#overlay').classList.toggle('show',open);$('#menuToggle').setAttribute('aria-expanded',String(open));});
  $('#overlay').addEventListener('click',()=>{ $('#sidebar').classList.remove('open');$('#overlay').classList.remove('show'); });
  $('#dialogClose').addEventListener('click',()=>$('#commandDialog').close());
  $('#commandSearch').addEventListener('input',renderCommands);
  $('#globalSearch').addEventListener('input',e=>{const q=e.target.value;if(q.trim()){renderSearch(q);navigate('search');}else if(state.view==='search')navigate('dashboard');});
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch').focus();}if(e.key==='Escape'){$('#sidebar').classList.remove('open');$('#overlay').classList.remove('show');}});
  $('#expandAnswers').addEventListener('click',e=>{const cards=$$('.question-card');const shouldOpen=cards.some(c=>!c.classList.contains('open'));cards.forEach(c=>c.classList.toggle('open',shouldOpen));e.currentTarget.textContent=shouldOpen?'Collapse all answers':'Expand all answers';});
  $('#resetProgress').addEventListener('click',()=>{if(confirm('Reset learned topics and completed labs? Bookmarks will stay.')){state.completed.clear();state.labDone.clear();save();renderLearn();renderLabs();renderDashboard();toast('Progress reset');}});
  renderDashboard();renderLearn();renderCommands();renderLabs();renderQuestions();renderQuiz();renderRevision();updateProgress();
}

document.addEventListener('DOMContentLoaded',init);


/* Interactive practical-terminal simulator */
const labHints = [
  ['Create missing parents in one command.','Use brace expansion: project/{src,docs,backup}.','Finish with tree permission and depth options.'],
  ['Convert rwx, r-x and --- using r=4,w=2,x=1.','The octal mode is 750.','Use = to set u, g and o exactly.'],
  ['Use the rm option that asks before deletion.','End option parsing before a filename beginning with -.','Your second command needs -- before -note.'],
  ['Use read -r twice.','Build one pipe-delimited record with printf.','Append with >> so old records survive; you can paste the full script.'],
  ['Extract field 3 with | as delimiter.','Sort before uniq.','Use uniq -u for values occurring once.'],
  ['Match the complete manager field including | delimiters.','Ignore letter case with grep.','Redirect the selected rows to mlist.'],
  ['Use sed substitution.','Include | around admin and account.','Use the global substitution flag.'],
  ['Use a sed address range.','The final line is represented by $.','Apply d to the range 10,$.'],
  ['^ is the start of every line.','Replace that position with two spaces.','Use the substitution s/^/  /.'],
  ['Department is field 4.','Sort before uniq -c.','Finish with numeric reverse sorting.'],
  ['Tell sort that | is the separator.','The salary key is field 6 only.','Add numeric and reverse modifiers to -k6,6.'],
  ['Append & to sleep.','The last background PID is $!, not $$.','Inspect with ps -p, then terminate using kill.'],
  ['Pipe the command into at for 10 PM.','Cron order: minute hour day month weekday.','Weekdays at 06:30 begin 30 6 * * 1-5.'],
  ['Check argument count using $#.','Use -f with -r, then test -d.','You can paste the complete script into the terminal.'],
  ['Read a choice and use case.','Make arms 1) date and 2) pwd.','The default arm starts with *).']
];

const labCheckPatterns = [
  [/mkdir\s+-p[\s\S]*project/,/touch[\s\S]*project\/src\/main\.sh/,/(tree[\s\S]*project|ls\s+-lR[\s\S]*project)/],
  [/chmod\s+750\s+run\.sh/,/chmod\s+u=rwx,g=rx,o=\s+run\.sh/],
  [/rm\s+-i\s+note/,/rm\s+-i\s+--\s+-note/],
  [/read\s+-r[\s\S]*itemno/,/read\s+-r[\s\S]*name/,/(printf|echo)[\s\S]*>>\s*item_mast/],
  [/cut[\s\S]*-f3[\s\S]*emp[\s\S]*\|[\s\S]*sort[\s\S]*\|[\s\S]*uniq\s+-u/],
  [/grep[\s\S]*-i[\s\S]*manager[\s\S]*emp[\s\S]*>\s*mlist/],
  [/sed[\s\S]*admin[\s\S]*account[\s\S]*emp/],
  [/sed[\s\S]*10,\$d[\s\S]*emp/],
  [/sed[\s\S]*s\/\^\/  \/[\s\S]*emp\.lst/],
  [/cut[\s\S]*-f4[\s\S]*emp[\s\S]*sort[\s\S]*uniq\s+-c[\s\S]*sort\s+-nr/],
  [/sort[\s\S]*-t["']?\|["']?[\s\S]*-k6,6nr[\s\S]*emp/],
  [/sleep\s+5m\s*&/,/echo[\s\S]*\$!/,/ps[\s\S]*-p[\s\S]*\$!/,/kill[\s\S]*\$!/],
  [/at\s+10(:00)?\s*(PM|pm)/,/30\s+6\s+\*\s+\*\s+1-5[\s\S]*backup\.sh/],
  [/\$#[\s\S]*-ne\s+1/,/-f[\s\S]*\$1/,/-r[\s\S]*\$1/,/-d[\s\S]*\$1/],
  [/case[\s\S]*choice/,/1\)[\s\S]*date/,/2\)[\s\S]*pwd/,/\*\)[\s\S]*Invalid/]
];

const terminalSessions = new Map();
const terminalEmp = [
  '1001|Asha|manager|admin|2022-01-10|90000','1002|Bharat|clerk|sales|2023-03-12|42000',
  '1003|Chirag|analyst|it|2021-07-08|75000','1004|Diya|manager|account|2020-09-21|95000',
  '1005|Eshan|clerk|admin|2024-02-11|39000','1006|Fatima|developer|it|2022-06-17|68000',
  '1007|Gopal|tester|it|2023-08-04|54000','1008|Heena|manager|sales|2019-12-01|99000',
  '1009|Ishan|designer|admin|2024-01-19|51000','1010|Jaya|clerk|account|2023-10-10|44000',
  '1011|Karan|developer|it|2022-11-30|71000','1012|Leena|director|admin|2018-05-05|125000'
].join('\n');

function createTerminalSession(labIndex){
  return {labIndex,cwd:'/home/student',hintIndex:0,historyIndex:0,transcript:[],commandHistory:[],lastPid:'4281',
    dirs:new Set(['/','/home','/home/student','/home/student/empty']),
    files:{
      '/home/student/emp':{content:terminalEmp,mode:'644'},'/home/student/emp.lst':{content:terminalEmp,mode:'644'},
      '/home/student/run.sh':{content:'#!/bin/bash\necho practice',mode:'644'},'/home/student/note':{content:'Linux exam notes',mode:'644'},
      '/home/student/-note':{content:'option-like filename',mode:'644'},'/home/student/names':{content:'asha\nbharat\nasha\ndiya\nbharat\nleena',mode:'644'},
      '/home/student/backup.sh':{content:'#!/bin/bash\necho backup',mode:'755'}
    }};
}
function getTerminalSession(index){if(!terminalSessions.has(index))terminalSessions.set(index,createTerminalSession(index));return terminalSessions.get(index);}
function normalizePath(path,cwd){
  if(!path||path==='~')return '/home/student';const source=path.startsWith('/')?path:`${cwd}/${path}`;const parts=[];
  source.split('/').forEach(part=>{if(!part||part==='.')return;part==='..'?parts.pop():parts.push(part);});return '/'+parts.join('/');
}
function shellTokens(text){
  const tokens=[];let current='',quote=null;
  for(let i=0;i<text.length;i++){const char=text[i];if(quote){if(char===quote)quote=null;else if(char==='\\'&&quote==='"'&&i+1<text.length)current+=text[++i];else current+=char;}else if(char==='"'||char==="'")quote=char;else if(/\s/.test(char)){if(current){tokens.push(current);current='';}}else current+=char;}
  if(current)tokens.push(current);return tokens;
}
function splitOutsideQuotes(text,delimiter='|'){
  const parts=[];let current='',quote=null;
  for(let i=0;i<text.length;i++){const char=text[i];if(quote){current+=char;if(char===quote&&text[i-1]!=='\\')quote=null;}else if(char==='"'||char==="'"){quote=char;current+=char;}else if(char===delimiter){parts.push(current.trim());current='';}else current+=char;}
  if(current.trim())parts.push(current.trim());return parts;
}
function terminalSource(tokens,input,session){
  if(input!==undefined&&input!==null&&input!=='')return input;
  for(let i=tokens.length-1;i>0;i--){const path=normalizePath(tokens[i],session.cwd);if(session.files[path])return session.files[path].content;}return '';
}
function terminalChildren(path,session){
  const prefix=path==='/'?'/':path+'/';const names=new Set();
  [...session.dirs,...Object.keys(session.files)].forEach(item=>{if(item.startsWith(prefix)&&item!==path){const rest=item.slice(prefix.length);if(rest&&!rest.includes('/'))names.add(rest);}});return [...names].sort();
}
function expandBracePath(value){const match=value.match(/^(.*)\{([^}]+)\}(.*)$/);return match?match[2].split(',').map(part=>match[1]+part+match[3]):[value];}
function basicRegex(pattern,flags=''){let source=pattern.replace(/([|+?()])/g,'\\$1');try{return new RegExp(source,flags);}catch{return new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),flags);}}

function runTerminalStage(raw,input,session){
  const tokens=shellTokens(raw),cmd=tokens[0],args=tokens.slice(1),options=args.filter(a=>a.startsWith('-')),values=args.filter(a=>!a.startsWith('-'));
  if(!cmd)return {out:input||''};
  if(cmd==='pwd')return {out:session.cwd};if(cmd==='whoami')return {out:'student'};if(cmd==='date')return {out:new Date().toString()};
  if(cmd==='help')return {out:'Supported: pwd cd ls tree mkdir rmdir touch cat cp mv rm chmod head tail cut sort uniq wc tr grep egrep fgrep sed echo printf ps jobs sleep kill at batch crontab man clear reset hint\nUse ↑/↓ for history. This is a safe simulator; WSL Ubuntu is installed for real practice.'};
  if(cmd==='man')return {out:`${values[0]||'command'}(1) — quick simulator manual. Open Command Vault for complete options.`};
  if(cmd==='cd'){const path=normalizePath(values[0]||'~',session.cwd);if(!session.dirs.has(path))return {error:`bash: cd: ${values[0]}: No such directory`};session.cwd=path;return {out:''};}
  if(cmd==='ls'){
    const target=[...args].reverse().find(a=>!a.startsWith('-'))||'.',path=normalizePath(target,session.cwd);if(session.files[path])return {out:target};if(!session.dirs.has(path))return {error:`ls: cannot access '${target}': No such file or directory`};
    const list=terminalChildren(path,session);if(options.join('').includes('l'))return {out:list.map(name=>{const full=normalizePath(name,path),file=session.files[full];return `${file?'-':'d'}${file?(file.mode==='750'?'rwxr-x---':'rw-r--r--'):'rwxr-xr-x'} 1 student student ${file?file.content.length:4096} ${name}`;}).join('\n')};return {out:list.join('  ')};
  }
  if(cmd==='tree'){
    const target=[...args].reverse().find(a=>!a.startsWith('-')&&!/^\d+$/.test(a))||'.',root=normalizePath(target,session.cwd);if(!session.dirs.has(root))return {error:`tree: ${target}: No such directory`};const lines=[target];
    const walk=(dir,prefix,depth)=>{if(depth>3)return;const children=terminalChildren(dir,session);children.forEach((name,i)=>{const last=i===children.length-1,full=normalizePath(name,dir);lines.push(`${prefix}${last?'└──':'├──'} ${name}`);if(session.dirs.has(full))walk(full,prefix+(last?'    ':'│   '),depth+1);});};walk(root,'',1);return {out:lines.join('\n')};
  }
  if(cmd==='mkdir'){values.forEach(v=>expandBracePath(v).forEach(expanded=>{const path=normalizePath(expanded,session.cwd),pieces=path.split('/').filter(Boolean);let built='';pieces.forEach((piece,i)=>{built+='/'+piece;if(options.includes('-p')||i===pieces.length-1)session.dirs.add(built);});}));return {out:''};}
  if(cmd==='rmdir'){values.forEach(v=>{const p=normalizePath(v,session.cwd);if(!terminalChildren(p,session).length)session.dirs.delete(p);});return {out:''};}
  if(cmd==='touch'){values.forEach(v=>{const p=normalizePath(v,session.cwd);if(!session.files[p])session.files[p]={content:'',mode:'644'};});return {out:''};}
  if(cmd==='chmod'){const mode=args.find(a=>!a.startsWith('-')),name=args[args.indexOf(mode)+1],p=normalizePath(name,session.cwd);if(!session.files[p])return {error:`chmod: cannot access '${name}'`};session.files[p].mode=mode==='u=rwx,g=rx,o='?'750':mode;return {out:''};}
  if(cmd==='rm'){let end=false;const targets=[];args.forEach(a=>{if(a==='--'){end=true;return;}if(end||!a.startsWith('-'))targets.push(a);});targets.forEach(v=>{const p=normalizePath(v,session.cwd);delete session.files[p];if(options.some(o=>o.includes('r')))session.dirs.delete(p);});return {out:options.some(o=>o.includes('i'))?'rm: simulated confirmation accepted (y)':''};}
  if(cmd==='cp'||cmd==='mv'){if(values.length<2)return {error:`${cmd}: missing destination`};const from=normalizePath(values[0],session.cwd);let to=normalizePath(values[1],session.cwd);if(!session.files[from])return {error:`${cmd}: cannot stat '${values[0]}'`};if(session.dirs.has(to))to=normalizePath(values[0].split('/').pop(),to);session.files[to]={...session.files[from]};if(cmd==='mv')delete session.files[from];return {out:''};}
  if(cmd==='cat'){if(values.length){const missing=values.find(v=>!session.files[normalizePath(v,session.cwd)]);if(missing)return {error:`cat: ${missing}: No such file`};return {out:values.map(v=>session.files[normalizePath(v,session.cwd)].content).join('\n')}}return {out:input||''};}
  if(cmd==='echo')return {out:args.join(' ').replace(/\$!/g,session.lastPid).replace(/\$\$/g,'3100').replace(/\$HOME/g,'/home/student').replace(/^['"]|['"]$/g,'')};
  if(cmd==='printf')return {out:args.join(' ').replace(/\\n/g,'\n')};
  if(cmd==='head'||cmd==='tail'){const lines=terminalSource(tokens,input,session).split('\n'),nAt=args.indexOf('-n'),count=nAt>=0?Number(args[nAt+1]):10;return {out:(cmd==='head'?lines.slice(0,count):lines.slice(-count)).join('\n')}}
  if(cmd==='cut'){const source=terminalSource(tokens,input,session),dm=raw.match(/-d\s*["']?(.)/),fm=raw.match(/-f\s*([\d,-]+)/),delimiter=dm?dm[1]:'\t',fields=(fm?fm[1]:'1').split(',').map(Number);return {out:source.split('\n').map(line=>{const cols=line.split(delimiter);return fields.map(f=>cols[f-1]??'').join(delimiter)}).join('\n')}}
  if(cmd==='sort'){
    let lines=terminalSource(tokens,input,session).split('\n').filter(Boolean);const tm=raw.match(/-t\s*["']?(.)/),km=raw.match(/-k\s*(\d+)/)||raw.match(/-k(\d+)/),delimiter=tm?tm[1]:null,field=km?Number(km[1])-1:null,numeric=/-\S*n/.test(raw),reverse=/-\S*r/.test(raw);
    lines.sort((a,b)=>{let av=field!==null?a.split(delimiter)[field]:a,bv=field!==null?b.split(delimiter)[field]:b;if(numeric)return Number(String(av).trim().split(/\s+/)[0])-Number(String(bv).trim().split(/\s+/)[0]);return String(av).localeCompare(String(bv));});if(reverse)lines.reverse();return {out:lines.join('\n')};
  }
  if(cmd==='uniq'){const lines=terminalSource(tokens,input,session).split('\n').filter(Boolean),groups=[];lines.forEach(line=>{const last=groups.at(-1);last&&last.line===line?last.count++:groups.push({line,count:1})});let selected=groups;if(options.includes('-u'))selected=groups.filter(g=>g.count===1);if(options.includes('-d'))selected=groups.filter(g=>g.count>1);return {out:selected.map(g=>`${options.includes('-c')?String(g.count).padStart(7)+' ':''}${g.line}`).join('\n')}}
  if(['grep','egrep','fgrep'].includes(cmd)){
    const opts=options.join(''),candidates=args.filter(a=>!a.startsWith('-')),pattern=candidates[0]||'',file=candidates[1],source=file&&session.files[normalizePath(file,session.cwd)]?session.files[normalizePath(file,session.cwd)].content:(input||'');let regex;
    try{regex=cmd==='fgrep'||opts.includes('F')?new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),opts.includes('i')?'i':''):cmd==='egrep'||opts.includes('E')?new RegExp(pattern,opts.includes('i')?'i':''):basicRegex(pattern,opts.includes('i')?'i':'')}catch{return {error:'grep: invalid pattern'}}
    let lines=source.split('\n').filter(line=>opts.includes('v')?!regex.test(line):regex.test(line));if(opts.includes('c'))return {out:String(lines.length)};return {out:lines.join('\n')};
  }
  if(cmd==='sed'){
    const script=args.find(a=>!a.startsWith('-'))||'',file=args.slice(args.indexOf(script)+1).find(a=>session.files[normalizePath(a,session.cwd)]);const source=file?session.files[normalizePath(file,session.cwd)].content:(input||''),sub=script.match(/^s(.)(.*?)\1(.*?)\1([g]*)$/);
    if(sub){const regex=basicRegex(sub[2],sub[4].includes('g')?'g':'');return {out:source.split('\n').map(line=>line.replace(regex,sub[3])).join('\n')}}const del=script.match(/^(\d+),\$d$/);if(del)return {out:source.split('\n').slice(0,Number(del[1])-1).join('\n')};const print=script.match(/^(\d+),(\d+)p$/);if(print)return {out:source.split('\n').slice(Number(print[1])-1,Number(print[2])).join('\n')};return {out:source};
  }
  if(cmd==='wc'){const source=terminalSource(tokens,input,session);if(options.includes('-l'))return {out:String(source?source.split('\n').length:0)};if(options.includes('-w'))return {out:String(source.trim()?source.trim().split(/\s+/).length:0)};return {out:`${source.split('\n').length} ${source.trim().split(/\s+/).length} ${source.length}`}}
  if(cmd==='tr'){const source=input||'';if(options.includes('-d'))return {out:source.replace(new RegExp(`[${values[0]}]`,'g'),'')};if(values[0]==='a-z'&&values[1]==='A-Z')return {out:source.toUpperCase()};return {out:source}}
  if(cmd==='sleep')return {out:raw.trim().endsWith('&')?`[1] ${session.lastPid}`:'(sleep completed instantly in simulator)'};if(cmd==='ps')return {out:`  PID  PPID TTY STAT CMD\n ${session.lastPid}  3100 pts/0 S sleep 5m`};if(cmd==='jobs')return {out:`[1]+ Running sleep 5m &`};if(cmd==='kill')return {out:`Process ${args.at(-1).replace('$!',session.lastPid)} sent SIGTERM`};
  if(cmd==='at')return {out:'job 1 queued at simulated time'};if(cmd==='batch')return {out:'job 2 queued for low load'};if(cmd==='crontab')return {out:'simulated crontab opened; enter the schedule next'};if(/^\d+\s+\d+\s+[\d*,-]+\s+[\d*,-]+\s+[\d*,-]+/.test(raw))return {out:'cron entry accepted'};
  if(['read','if','elif','else','fi','case','esac','for','while','until','do','done','exit'].includes(cmd)||raw.startsWith('#!'))return {out:'Shell-script line accepted for challenge checking.'};
  return {error:`bash: ${cmd}: command not found in simulator. Type help.`};
}

function executeTerminalLine(line,session){
  const trimmed=line.trim();if(!trimmed)return {out:''};if(trimmed==='clear'){session.transcript=[];return {clear:true,out:''}}if(trimmed==='reset')return {reset:true,out:''};if(trimmed==='hint')return {hint:true,out:''};
  if(trimmed.includes('\n')&&(trimmed.startsWith('#!')||/\b(if|case|read|for|while|until)\b/.test(trimmed)))return {out:'Multi-line shell script accepted. Requirements are being checked.'};
  const redirect=trimmed.match(/\s(>>|>)\s*([^\s]+)\s*$/);let command=redirect?trimmed.slice(0,redirect.index):trimmed,stream='';
  for(const stage of splitOutsideQuotes(command)){const result=runTerminalStage(stage,stream,session);if(result.error)return result;stream=result.out??'';}
  if(redirect){const path=normalizePath(redirect[2],session.cwd),old=session.files[path]?.content||'';session.files[path]={content:redirect[1]==='>>'?(old+(old?'\n':'')+stream):stream,mode:session.files[path]?.mode||'644'};return {out:''}}return {out:stream};
}
function terminalChallengeProgress(session){const text=session.commandHistory.join('\n'),patterns=labCheckPatterns[session.labIndex]||[];return {done:patterns.filter(pattern=>pattern.test(text)).length,total:patterns.length};}
