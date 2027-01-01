# Step 01 | Cloud lab

Run from the Step 01 directory of the existing 12-node Cloud lab. These checks expect the lab addresses in evidence/path.txt and the Cloud config mounts in /workspace/val12. They are not standalone Windows installers.

- After a node restart, run `python3 lab12/route.py` to recreate missing internal veth pairs, the separate HQ switch bridge and scoped routes. This needs Docker and NET_ADMIN within the lab namespaces. The helper containers join only the named lab nodes. The script does not add a default route or publish ports.
- Run `bash lab12/capture.sh` for a fresh 30-second HQ capture. It starts temporary DNS and TLS processes, uses synthetic certificates and writes stafflan and wan1 capture files. It replaces those captures. For the recorded text output see ../evidence/original-path.txt.
- The one-time provisioning script ssh01.py creates local users and modifies container startup. Do not rerun it on a production machine. check01.py tests the lab accounts and copies only the public FRR and SSH configuration. It uses the per-client private keys already inside the lab. Never copy lab/secrets into a submission.
- A Docker restart keeps the router configuration. A complete rebuild needs provisioning again. No background process monitors or recreates links.
