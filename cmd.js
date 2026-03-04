import { exec } from "child_process";

export function pingHostBad(host) {
  // injection: host vient de l'utilisateur
  return new Promise((resolve, reject) => {
    exec("ping -c 1 " + host, (err, stdout) => (err ? reject(err) : resolve(stdout)));
  });
}