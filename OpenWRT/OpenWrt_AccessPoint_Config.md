# OpenWrt Access Point - Configuração Básica

## Visão Geral

Este documento apresenta as configurações básicas para transformar um dispositivo com OpenWrt em um Access Point funcional, especialmente quando utilizado com módulos WiFi Hi-Link.

## Pré-requisitos

### Hardware Necessário

- Dispositivo compatível com OpenWrt
- Módulo WiFi Hi-Link (recomendados: HLK-RM65, HLK-RM60, HK-7628N)
- Fonte de alimentação adequada
- Cabo Ethernet para configuração inicial

### Software Necessário

- OpenWrt firmware instalado
- Acesso via SSH ou interface web
- Cliente SSH (PuTTY, Terminal, etc.)

## Configuração Inicial

### 1. Acesso ao Sistema

#### Via Interface Web

```
URL: http://192.168.1.1
Usuário: root
Senha: (definida durante instalação)
```

#### Via SSH

```bash
ssh root@192.168.1.1
```

### 2. Configuração de Rede

#### Configuração da Interface LAN

```bash
# Editar configuração de rede
vi /etc/config/network

# Configuração básica da LAN
config interface 'lan'
    option ifname 'eth0'
    option proto 'static'
    option ipaddr '192.168.1.1'
    option netmask '255.255.255.0'
```

#### Configuração da Interface WiFi

```bash
# Editar configuração wireless
vi /etc/config/wireless

# Configuração básica do WiFi
config wifi-device 'radio0'
    option type 'mac80211'
    option channel '6'
    option hwmode '11g'
    option path 'platform/10180000.wmac'
    option htmode 'HT20'

config wifi-iface 'default_radio0'
    option device 'radio0'
    option network 'lan'
    option mode 'ap'
    option ssid 'OpenWrt-AP'
    option encryption 'psk2'
    option key 'sua_senha_aqui'
```

### 3. Configuração DHCP

```bash
# Editar configuração DHCP
vi /etc/config/dhcp

# Configuração do servidor DHCP
config dnsmasq
    option domainneeded '1'
    option boguspriv '1'
    option filterwin2k '0'
    option localise_queries '1'
    option rebind_protection '1'
    option rebind_localhost '1'
    option local '/lan/'
    option domain 'lan'
    option expandhosts '1'
    option nonegcache '0'
    option authoritative '1'
    option readethers '1'
    option leasefile '/tmp/dhcp.leases'
    option resolvfile '/tmp/resolv.conf.auto'

config dhcp 'lan'
    option interface 'lan'
    option start '100'
    option limit '150'
    option leasetime '12h'
```

## Configurações Específicas para Módulos Hi-Link

### HLK-RM65 (Recomendado para máxima confiabilidade)

```bash
config wifi-device 'radio0'
    option type 'mac80211'
    option channel '6'
    option hwmode '11n'
    option htmode 'HT40'
    option txpower '20'
    option country 'BR'
```

### HLK-RM60 (Performance superior)

```bash
config wifi-device 'radio0'
    option type 'mac80211'
    option channel '11'
    option hwmode '11n'
    option htmode 'HT40'
    option txpower '18'
```

### HK-7628N (Alta performance)

```bash
config wifi-device 'radio0'
    option type 'mac80211'
    option channel '1'
    option hwmode '11n'
    option htmode 'HT40'
    option txpower '20'
```

## Comandos Básicos de Gerenciamento

### Reiniciar Serviços

```bash
# Reiniciar rede
/etc/init.d/network restart

# Reiniciar WiFi
wifi reload

# Reiniciar DHCP
/etc/init.d/dnsmasq restart
```

### Verificar Status

```bash
# Status das interfaces
ifconfig

# Status do WiFi
iwconfig

# Clientes conectados
cat /tmp/dhcp.leases

# Log do sistema
logread
```

### Monitoramento Básico

```bash
# Verificar sinal WiFi
iwlist scan

# Estatísticas de interface
cat /proc/net/dev

# Uso de CPU e memória
top
```

## Configurações de Segurança Básicas

### Firewall

```bash
# Configuração básica do firewall
vi /etc/config/firewall

config defaults
    option syn_flood '1'
    option input 'ACCEPT'
    option output 'ACCEPT'
    option forward 'REJECT'

config zone
    option name 'lan'
    option input 'ACCEPT'
    option output 'ACCEPT'
    option forward 'ACCEPT'
    list network 'lan'
```

### Senha WiFi Segura

- Mínimo 12 caracteres
- Combinação de letras, números e símbolos
- Evitar palavras do dicionário
- Trocar periodicamente

## Solução de Problemas Comuns

### WiFi não aparece

```bash
# Verificar se o módulo está carregado
lsmod | grep mac80211

# Recarregar driver WiFi
rmmod mt76x2e
modprobe mt76x2e

# Verificar logs
dmesg | grep wifi
```

### Clientes não conseguem conectar

```bash
# Verificar configuração DHCP
cat /etc/config/dhcp

# Verificar se DHCP está rodando
ps | grep dnsmasq

# Reiniciar serviços
/etc/init.d/dnsmasq restart
```

### Performance baixa

```bash
# Verificar canal WiFi
iwlist channel

# Mudar canal (evitar interferência)
uci set wireless.radio0.channel='11'
uci commit wireless
wifi reload
```

## Backup e Restauração

### Criar Backup

```bash
# Backup completo da configuração
sysupgrade -b /tmp/backup-$(date +%Y%m%d).tar.gz
```

### Restaurar Configuração

```bash
# Restaurar backup
sysupgrade -r /tmp/backup-20241007.tar.gz
```

## Próximos Passos

Após a configuração básica, consulte:

- **[OpenWrt_AccessPoint_Detailed.md](OpenWrt_AccessPoint_Detailed.md)** para configurações avançadas
- Documentação oficial do OpenWrt
- Manuais específicos dos módulos Hi-Link

## Referências

- [Documentação Oficial OpenWrt](https://openwrt.org/docs/start)
- [Hi-Link Module Documentation](../documentacao/)
- [OpenWrt WiFi Configuration](https://openwrt.org/docs/guide-user/network/wifi/basic)

---

**Nota:** Este documento é baseado no conteúdo do arquivo `OpenWrt_AccessPoint_Config.pdf` localizado em `../documentacao/`.
