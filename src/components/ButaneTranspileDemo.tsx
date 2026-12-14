import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, RotateCcw } from "lucide-react";

const CLOUD_INIT_LINES = [
  "#cloud-config",
  "users:",
  "  - name: core",
  "    ssh_authorized_keys:",
  "      - ssh-ed25519 AAAAC3NzaC1lZDI1...",
  "ntp:",
  "  enabled: true",
  "  servers:",
  "    - 0.pool.ntp.org",
  "fs_setup:",
  "  - label: etcd",
  "    filesystem: ext4",
  "    device: /dev/nvme1n1",
  "    partition: 1",
];

const BUTANE_LINES = [
  "version: 1.1.0",
  "variant: flatcar",
  "passwd:",
  "  users:",
  "    - name: core",
  "      ssh_authorized_keys:",
  "        - ssh-ed25519 AAAAC3NzaC1lZDI1...",
  "storage:",
  "  files:",
  "    - overwrite: true",
  "      path: /etc/systemd/timesyncd.conf.d/60-butane-init.conf",
  "      contents:",
  '        inline: "[Time]\\nNTP=\\nNTP=0.pool.ntp.org\\n"',
  "      mode: 420",
  "  filesystems:",
  "    - device: /dev/nvme1n1p1",
  "      format: ext4",
  "      label: etcd",
  "      wipe_filesystem: false",
];

function YamlLine({ line }: { line: string }) {
  if (line.startsWith("#")) {
    return <span className="text-[#6c7086]">{line}</span>;
  }

  const keyMatch = line.match(/^(\s*(?:-\s+)?)([a-zA-Z0-9_]+)(:)(.*)$/);
  if (keyMatch) {
    const [, indent, key, colon, rest] = keyMatch;
    return (
      <>
        <span className="text-[#cdd6f4]">{indent}</span>
        <span className="text-[#89b4fa]">{key}</span>
        <span className="text-[#9399b2]">{colon}</span>
        <span className="text-[#a6e3a1]">{rest}</span>
      </>
    );
  }

  const listMatch = line.match(/^(\s*-\s+)(.*)$/);
  if (listMatch) {
    const [, prefix, value] = listMatch;
    return (
      <>
        <span className="text-[#9399b2]">{prefix}</span>
        <span className="text-[#a6e3a1]">{value}</span>
      </>
    );
  }

  return <span className="text-[#cdd6f4]">{line}</span>;
}

export default function ButaneTranspileDemo() {
  const [transpiled, setTranspiled] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <div className="not-prose my-8">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-4">
        <div className="flex flex-col rounded-lg border border-neutral-300 bg-[#1e1e2e] overflow-hidden">
          <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 text-xs font-mono text-[#a6adc8]">
            <span>cloud-init.yaml</span>
            <span className="text-[#6c7086]">input</span>
          </div>
          <pre className="p-4 text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto flex-1 m-0">
            <code>
              {CLOUD_INIT_LINES.map((line, i) => (
                <div key={i}>
                  <YamlLine line={line} />
                </div>
              ))}
            </code>
          </pre>
        </div>

        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={() => setTranspiled((prev) => !prev)}
            className={`btn min-w-[124px] text-sm font-medium whitespace-nowrap ${
              transpiled ? "btn-secondary" : "btn-primary"
            }`}
          >
            {transpiled ? (
              <>
                <RotateCcw className="size-4" aria-hidden="true" />
                Reset
              </>
            ) : (
              <>
                Transpile
                <ArrowRight
                  className="size-4 rotate-90 lg:rotate-0"
                  aria-hidden="true"
                />
              </>
            )}
          </button>
        </div>

        <div
          aria-live="polite"
          className={`flex flex-col rounded-lg border overflow-hidden transition-colors duration-200 ${
            transpiled
              ? "border-[#13bdce]/60 bg-[#1e1e2e]"
              : "border-dashed border-neutral-300 bg-neutral-50"
          }`}
        >
          <div
            className={`flex items-center justify-between px-3.5 py-2 border-b text-xs font-mono ${
              transpiled
                ? "border-white/10 text-[#13bdce]"
                : "border-neutral-200 text-neutral-500"
            }`}
          >
            <span>butane.yaml</span>
            <span className={transpiled ? "text-[#a6adc8]" : "text-neutral-400"}>
              {transpiled ? "variant: flatcar" : "output"}
            </span>
          </div>

          <div className="grid flex-1">
            <pre
              aria-hidden="true"
              className="col-start-1 row-start-1 invisible pointer-events-none select-none p-4 text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto m-0"
            >
              <code>
                {BUTANE_LINES.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </code>
            </pre>

            <AnimatePresence mode="wait" initial={false}>
              {transpiled ? (
                <motion.pre
                  key="output"
                  initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="col-start-1 row-start-1 p-4 text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto m-0"
                >
                  <code>
                    {BUTANE_LINES.map((line, i) => (
                      <motion.div
                        key={i}
                        initial={reducedMotion ? false : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.16,
                          delay: reducedMotion ? 0 : i * 0.015,
                          ease: "easeOut",
                        }}
                      >
                        <YamlLine line={line} />
                      </motion.div>
                    ))}
                  </code>
                </motion.pre>
              ) : (
                <motion.div
                  key="empty"
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="col-start-1 row-start-1 flex flex-col items-center justify-center gap-2 p-6 text-center"
                >
                  <span className="text-sm text-neutral-500">
                    Click <strong className="font-semibold text-neutral-800">Transpile</strong> to convert to Butane
                  </span>
                  <code className="text-xs font-mono text-neutral-400">
                    bt cloud-init.yaml &gt; butane.yaml
                  </code>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
