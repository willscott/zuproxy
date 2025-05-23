# Zuproxy

Zuproxy provides an interface for policy routing by users of a lan / overlay network.


The service acts as a default 'exit' bridge equivalent to mulvad exits, but allows blinded/anonymous "premium" services, to allow residents to set their network either as part of a group they belong to, or to a personal network exit.

## Components

* This is a nextJS app that integrates zupass and wagmi for validation of both semi-anonymous and chain-based identities.
* policyrouter - https://github.com/willscott/policyrouter - translates authorized zuproxy requests into provisioning of additional IPs addresses and how traffic is routed to the internet
* pdns - https://github.com/willscott/pdns - adds DNS records to IP addresses managed by policyrouter 
