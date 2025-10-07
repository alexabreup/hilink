# OpenWrt Access Point - Configuração Detalhada e Avançada

## Visão Geral

Este documento apresenta configurações avançadas e otimizações para Access Points OpenWrt com módulos Hi-Link, incluindo múltiplos SSIDs, VLANs, QoS e monitoramento avançado.

## Arquitetura Avançada

### Topologia de Rede Recomendada
```
Internet → Router Principal → Switch → OpenWrt AP (Módulo Hi-Link)
                                   ├── VLAN 10 (Corporativo)
                                   ├── VLAN 20 (Convidados)
                                   └── VLAN 30 (IoT)
```

### Planejamento de Canais WiFi
```
Canal 1  (2412 MHz) - Sem sobreposição
Canal 6  (2437 MHz) - Sem sobreposição  
Canal 11 (2462 MHz) - Sem sobreposição
Canal 36 (5180 MHz) - 5GHz banda baixa
Canal 149 (5745 MHz) - 5GHz banda alta
```

## Configuração Multi-SSID

### Estrutura de Múltiplas Redes
```bash
# /etc/config/wireless - Configuração avançada

# Radio 2.4GHz
config wifi-device 'radio0'
    option type 'mac80211'
    option channel 'auto'
    option hwmode '11g'
    option path 'platform/10180000.wmac'
    option htmode 'HT40'
    option txpower '20'
    option country 'BR'
    option legacy_rates '1'
    option beacon_int '100'
    option dtim_period '2'

# SSID Corporativo
config wifi-iface 'corporate'
    option device 'radio0'
    option network 'corporate'
    option mode 'ap'
    option ssid 'Corp-WiFi'
    option encryption 'psk2+ccmp'
    option key 'senha_corporativa_segura'
    option isolate '0'
    option hidden '0'
    option wmm '1'

# SSID Convidados
config wifi-iface 'guest'
    option device 'radio0'
    option network 'guest'
    option mode 'ap'
    option ssid 'Guest-WiFi'
    option encryption 'psk2+ccmp'
    option key 'senha_convidados'
    option isolate '1'
    option hidden '0'
    option wmm '1'

# SSID IoT
config wifi-iface 'iot'
    option device 'radio0'
    option network 'iot'
    option mode 'ap'
    option ssid 'IoT-Network'
    option encryption 'psk2+ccmp'
    option key 'senha_iot_devices'
    option isolate '1'
    option hidden '1'
    option wmm '0'
```

### Configuração de VLANs
```bash
# /etc/config/network - VLANs avançadas

# VLAN Corporativa
config interface 'corporate'
    option ifname 'eth0.10'
    option proto 'static'
    option ipaddr '192.168.10.1'
    option netmask '255.255.255.0'

# VLAN Convidados
config interface 'guest'
    option ifname 'eth0.20'
    option proto 'static'
    option ipaddr '192.168.20.1'
    option netmask '255.255.255.0'

# VLAN IoT
config interface 'iot'
    option ifname 'eth0.30'
    option proto 'static'
    option ipaddr '192.168.30.1'
    option netmask '255.255.255.0'

# Configuração do Switch
config switch
    option name 'switch0'
    option ports '0 1 2 3 6'
    option blinkrate '2'

config switch_vlan
    option device 'switch0'
    option vlan '1'
    option ports '0 1 2 3 6t'

config switch_vlan
    option device 'switch0'
    option vlan '10'
    option ports '0t 6t'

config switch_vlan
    option device 'switch0'
    option vlan '20'
    option ports '1t 6t'

config switch_vlan
    option device 'switch0'
    option vlan '30'
    option ports '2t 6t'
```

## Otimizações para Módulos Hi-Link

### HLK-RM65 - Configuração Máxima Performance
```bash
# Configurações específicas para HLK-RM65
config wifi-device 'radio0'
    option type 'mac80211'
    option channel '6'
    option hwmode '11n'
    option htmode 'HT40'
    option txpower '20'
    option country 'BR'
    
    # Otimizações avançadas
    option beacon_int '100'
    option dtim_period '1'
    option max_listen_int '65535'
    option rts_threshold '2347'
    option frag_threshold '2346'
    
    # Performance tuning
    option short_gi_20 '1'
    option short_gi_40 '1'
    option tx_burst '1'
```

### HLK-RM60 - Balanceamento Performance/Consumo
```bash
config wifi-device 'radio0'
    option type 'mac80211'
    option channel '11'
    option hwmode '11n'
    option htmode 'HT40'
    option txpower '18'
    
    # Configurações balanceadas
    option beacon_int '102'
    option dtim_period '2'
    option short_preamble '1'
    option wmm_enabled '1'
```

### HK-7628N - Alta Densidade de Clientes
```bash
config wifi-device 'radio0'
    option type 'mac80211'
    option channel '1'
    option hwmode '11n'
    option htmode 'HT40'
    option txpower '20'
    
    # Otimizações para muitos clientes
    option beacon_int '100'
    option dtim_period '3'
    option max_num_sta '50'
    option probe_resp_offload '1'
```

## Configuração de QoS Avançado

### Traffic Shaping por SSID
```bash
# /etc/config/qos

config interface 'corporate'
    option classgroup 'Default'
    option enabled '1'
    option upload '50000'
    option download '100000'

config interface 'guest'
    option classgroup 'Default'
    option enabled '1'
    option upload '10000'
    option download '20000'

config interface 'iot'
    option classgroup 'Default'
    option enabled '1'
    option upload '5000'
    option download '10000'

# Classificação de tráfego
config classify
    option target 'Priority'
    option ports '22,53,80,443'
    option comment 'Tráfego prioritário'

config classify
    option target 'Normal'
    option ports '25,110,143,993,995'
    option comment 'Email'

config classify
    option target 'Bulk'
    option ports '20,21'
    option comment 'FTP'
```

### Bandwidth Limiting por Cliente
```bash
# Script para limitação individual
#!/bin/sh

# Limitar largura de banda por MAC
tc qdisc add dev br-corporate root handle 1: htb default 30
tc class add dev br-corporate parent 1: classid 1:1 htb rate 100mbit
tc class add dev br-corporate parent 1:1 classid 1:10 htb rate 10mbit ceil 20mbit
tc class add dev br-corporate parent 1:1 classid 1:20 htb rate 5mbit ceil 10mbit

# Filtros por MAC address
tc filter add dev br-corporate protocol ip parent 1:0 prio 1 u32 \
    match ether dst 00:11:22:33:44:55 flowid 1:10

tc filter add dev br-corporate protocol ip parent 1:0 prio 1 u32 \
    match ether dst 00:11:22:33:44:66 flowid 1:20
```

## Segurança Avançada

### Configuração de Firewall Detalhada
```bash
# /etc/config/firewall - Configuração avançada

# Zona Corporativa
config zone
    option name 'corporate'
    option input 'ACCEPT'
    option output 'ACCEPT'
    option forward 'ACCEPT'
    list network 'corporate'

# Zona Convidados (restrita)
config zone
    option name 'guest'
    option input 'REJECT'
    option output 'ACCEPT'
    option forward 'REJECT'
    list network 'guest'

# Zona IoT (isolada)
config zone
    option name 'iot'
    option input 'DROP'
    option output 'ACCEPT'
    option forward 'DROP'
    list network 'iot'

# Regras de acesso entre zonas
config rule
    option name 'Allow-Guest-Internet'
    option src 'guest'
    option dest 'wan'
    option target 'ACCEPT'

config rule
    option name 'Block-Guest-LAN'
    option src 'guest'
    option dest 'corporate'
    option target 'REJECT'

config rule
    option name 'Allow-IoT-Specific'
    option src 'iot'
    option dest 'wan'
    option dest_port '80,443,8883'
    option target 'ACCEPT'
```

### MAC Address Filtering
```bash
# /etc/config/wireless - Filtro MAC

config wifi-iface 'corporate'
    option device 'radio0'
    option network 'corporate'
    option mode 'ap'
    option ssid 'Corp-WiFi'
    option encryption 'psk2+ccmp'
    option key 'senha_segura'
    option macfilter '1'
    list maclist '00:11:22:33:44:55'
    list maclist '00:11:22:33:44:66'
    list maclist '00:11:22:33:44:77'
```

### Configuração RADIUS (Enterprise)
```bash
# Configuração WPA2-Enterprise
config wifi-iface 'enterprise'
    option device 'radio0'
    option network 'corporate'
    option mode 'ap'
    option ssid 'Corp-Enterprise'
    option encryption 'wpa2'
    option server '192.168.10.100'
    option port '1812'
    option key 'radius_shared_secret'
    option nasid 'openwrt-ap-01'
    option auth_server '192.168.10.100'
    option auth_port '1812'
    option auth_secret 'radius_auth_secret'
    option acct_server '192.168.10.100'
    option acct_port '1813'
    option acct_secret 'radius_acct_secret'
```

## Monitoramento e Logging Avançado

### Configuração de Logs Detalhados
```bash
# /etc/config/system - Logging avançado

config system
    option hostname 'OpenWrt-AP'
    option timezone 'BRT3BRST,M10.3.0/0,M2.3.0/0'
    option ttylogin '0'
    option log_size '64'
    option urandom_seed '0'
    option log_ip '192.168.10.100'
    option log_port '514'
    option log_proto 'udp'
    option cronloglevel '5'

# Logs específicos por serviço
config system
    option klogconsolelog '7'
    option log_buffer_size '64'
    option log_file '/tmp/system.log'
```

### Scripts de Monitoramento
```bash
#!/bin/sh
# /usr/bin/wifi-monitor.sh

# Monitoramento de clientes WiFi
while true; do
    echo "$(date): WiFi Status Report" >> /tmp/wifi-monitor.log
    
    # Clientes conectados por SSID
    for iface in corporate guest iot; do
        clients=$(iw dev wlan0-$iface station dump | grep Station | wc -l)
        echo "SSID $iface: $clients clients" >> /tmp/wifi-monitor.log
    done
    
    # Qualidade do sinal
    iwconfig wlan0 | grep "Signal level" >> /tmp/wifi-monitor.log
    
    # Uso de CPU e memória
    echo "CPU: $(cat /proc/loadavg)" >> /tmp/wifi-monitor.log
    echo "Memory: $(free | grep Mem)" >> /tmp/wifi-monitor.log
    echo "---" >> /tmp/wifi-monitor.log
    
    sleep 300  # 5 minutos
done
```

### SNMP para Monitoramento Externo
```bash
# Instalação e configuração SNMP
opkg update
opkg install snmpd

# /etc/config/snmpd
config agent
    option agentaddress 'UDP:161'
    
config com2sec 'ro'
    option secname 'ro'
    option source 'default'
    option community 'public'

config access
    option name 'ro'
    option group 'ro'
    option context 'none'
    option match 'exact'
    option level 'noauth'
    option prefix '1.3.6.1.2.1.1'
    option read 'all'
    option write 'none'
    option notify 'none'
```

## Otimização de Performance

### Tuning do Kernel
```bash
# /etc/sysctl.conf - Otimizações de rede

# Buffer sizes
net.core.rmem_default = 262144
net.core.rmem_max = 16777216
net.core.wmem_default = 262144
net.core.wmem_max = 16777216

# TCP optimizations
net.ipv4.tcp_rmem = 4096 65536 16777216
net.ipv4.tcp_wmem = 4096 65536 16777216
net.ipv4.tcp_congestion_control = bbr

# WiFi specific
net.core.netdev_max_backlog = 5000
net.core.netdev_budget = 600
```

### Configuração de Antenas (para módulos compatíveis)
```bash
# Configuração de diversidade de antenas
config wifi-device 'radio0'
    option type 'mac80211'
    option channel '6'
    option hwmode '11n'
    option htmode 'HT40'
    
    # Configurações de antena
    option txantenna '3'  # Ambas antenas TX
    option rxantenna '3'  # Ambas antenas RX
    option antenna_gain '2'
```

## Backup e Recuperação Avançados

### Script de Backup Automatizado
```bash
#!/bin/sh
# /usr/bin/backup-config.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/tmp/backups"
REMOTE_SERVER="192.168.10.100"

mkdir -p $BACKUP_DIR

# Backup da configuração
sysupgrade -b $BACKUP_DIR/config_$DATE.tar.gz

# Backup de logs
tar -czf $BACKUP_DIR/logs_$DATE.tar.gz /tmp/*.log

# Backup de scripts customizados
tar -czf $BACKUP_DIR/scripts_$DATE.tar.gz /usr/bin/*.sh

# Enviar para servidor remoto (opcional)
scp $BACKUP_DIR/* root@$REMOTE_SERVER:/backups/openwrt/

# Limpar backups antigos (manter últimos 7 dias)
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
```

### Configuração de Cron para Automação
```bash
# /etc/crontabs/root

# Backup diário às 2:00
0 2 * * * /usr/bin/backup-config.sh

# Monitoramento a cada 5 minutos
*/5 * * * * /usr/bin/wifi-monitor.sh

# Reiniciar WiFi semanalmente (domingo 3:00)
0 3 * * 0 wifi reload

# Limpeza de logs mensalmente
0 1 1 * * logread -f > /dev/null
```

## Troubleshooting Avançado

### Análise de Performance WiFi
```bash
# Teste de throughput
iperf3 -s &  # Servidor
iperf3 -c 192.168.10.1 -t 60  # Cliente

# Análise de espectro
iw dev wlan0 scan | grep -E "(BSS|freq|signal)"

# Estatísticas detalhadas
cat /sys/kernel/debug/ieee80211/phy0/statistics/*
```

### Debug de Conectividade
```bash
# Captura de pacotes WiFi
tcpdump -i wlan0 -w /tmp/wifi-capture.pcap

# Análise de associação
iw event -t

# Log de autenticação
logread | grep -i "auth\|assoc"
```

## Integração com Sistemas de Gerenciamento

### API REST para Monitoramento
```bash
# Script para expor métricas via HTTP
#!/usr/bin/lua

local http = require "socket.http"
local json = require "json"

function get_wifi_stats()
    local stats = {}
    
    -- Clientes conectados
    local clients = io.popen("iw dev wlan0 station dump | grep Station | wc -l"):read("*n")
    stats.connected_clients = clients
    
    -- Qualidade do sinal
    local signal = io.popen("iwconfig wlan0 | grep 'Signal level' | awk '{print $4}' | cut -d'=' -f2"):read("*l")
    stats.signal_level = signal
    
    -- Uso de CPU
    local cpu = io.popen("cat /proc/loadavg | awk '{print $1}'"):read("*n")
    stats.cpu_load = cpu
    
    return json.encode(stats)
end

-- Servidor HTTP simples
local server = socket.bind("*", 8080)
while true do
    local client = server:accept()
    client:send("HTTP/1.1 200 OK\r\nContent-Type: application/json\r\n\r\n")
    client:send(get_wifi_stats())
    client:close()
end
```

## Referências e Documentação Adicional

### Links Úteis
- [OpenWrt Advanced Configuration](https://openwrt.org/docs/guide-user/advanced/start)
- [WiFi Performance Tuning](https://openwrt.org/docs/guide-user/network/wifi/performance)
- [VLAN Configuration Guide](https://openwrt.org/docs/guide-user/network/vlan/switch_configuration)
- [QoS Configuration](https://openwrt.org/docs/guide-user/network/traffic-shaping/start)

### Módulos Hi-Link Específicos
- **HLK-RM65**: Configurações para máxima confiabilidade
- **HLK-RM60**: Balanceamento performance/consumo
- **HK-7628N**: Otimizações para alta densidade
- **HLK-RM04**: Flexibilidade máxima de configuração

### Ferramentas de Diagnóstico
```bash
# Instalação de ferramentas adicionais
opkg update
opkg install tcpdump-mini
opkg install iperf3
opkg install htop
opkg install nano
opkg install curl
```

---

**Nota:** Este documento é baseado no conteúdo do arquivo `OpenWrt_AccessPoint_Detailed.pdf` localizado em `../documentacao/` e representa configurações avançadas para uso profissional com módulos Hi-Link.