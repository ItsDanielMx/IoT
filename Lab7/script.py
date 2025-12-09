import paho.mqtt.client as mqtt
import pandas as pd
import json
from datetime import datetime
import ssl

MQTT_BROKER = "eb717428de274883ada0d97fd1689fe5.s1.eu.hivemq.cloud"
MQTT_PORT = 8883
MQTT_USER = "ItsDanielMx"
MQTT_PASSWORD = "Daniel1234"
MQTT_TOPIC = "iot/urban/sensores"

datos_recibidos = []

def on_connect(client, userdata, flags, rc):
    if rc == 0:
        print("Conectado al broker MQTT")
        client.subscribe(MQTT_TOPIC)
    else:
        print(f"Error de conexión. Código: {rc}")

def on_message(client, userdata, msg):
    try:
        # Decodificar el mensaje JSON
        payload = msg.payload.decode('utf-8')
        data = json.loads(payload)
        
        # Agregar timestamp
        data['timestamp'] = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        
        # Mostrar en consola
        print("\n" + "="*60)
        print(f"MENSAJE RECIBIDO [{data['timestamp']}]")
        print("="*60)
        print(f"Temperatura:     {data.get('temp_C', 'N/A')}°C")
        print(f"Humedad:         {data.get('humedad_porc', 'N/A')}%")
        print(f"Distancia:       {data.get('distancia_cm', 'N/A')} cm")
        print(f"Luz (Raw):       {data.get('luz_raw', 'N/A')}")
        print(f"Luz (Lux):       {data.get('luz_lux', 'N/A')}")
        print("="*60)
        
        datos_recibidos.append(data)
        print(f"Total de mensajes guardados: {len(datos_recibidos)}")
        
    except json.JSONDecodeError:
        print(f"Error al decodificar JSON: {payload}")
    except Exception as e:
        print(f"Error al procesar mensaje: {e}")

def on_disconnect(client, userdata, rc):
    """Callback cuando se desconecta"""
    if rc != 0:
        print(f"Desconexión inesperada. Código: {rc}")

def main():
    print("Iniciando Cliente MQTT...")
    
    client = mqtt.Client(client_id="PythonClient-Receptor")
    client.username_pw_set(MQTT_USER, MQTT_PASSWORD)
    
    client.tls_set(cert_reqs=ssl.CERT_REQUIRED, tls_version=ssl.PROTOCOL_TLS)
    
    client.on_connect = on_connect
    client.on_message = on_message
    client.on_disconnect = on_disconnect
    
    try:
        client.connect(MQTT_BROKER, MQTT_PORT, 60)
        
        print("\nEsperando mensajes... (Presiona Ctrl+C para detener)\n")
        client.loop_forever()
        
    except KeyboardInterrupt:
        print("\n\nDeteniendo cliente...")
        
        if datos_recibidos:
            df = pd.DataFrame(datos_recibidos)
            
            # Guardar CSV
            csv_filename = f"datos_recibidos_{datetime.now().strftime('%Y%m%d_%H%M%S')}.csv"
            df.to_csv(csv_filename, index=False, encoding='utf-8')
            print(f"Datos exportados a: {csv_filename}")
            
            # Guardar TXT
            txt_filename = f"datos_recibidos_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt"
            with open(txt_filename, 'w', encoding='utf-8') as f:
                f.write(df.to_string())
            print(f"Datos exportados a: {txt_filename}")
            
            print(f"\nESTADÍSTICAS:")
            print(f"   • Total de registros: {len(df)}")
            print(f"   • Temperatura promedio: {df['temp_C'].mean():.2f}°C")
            print(f"   • Humedad promedio: {df['humedad_porc'].mean():.2f}%")
            print(f"   • Distancia promedio: {df['distancia_cm'].mean():.2f} cm")
        else:
            print("No se recibieron datos para exportar.")
        
        client.disconnect()
        print("Cliente desconectado correctamente.")
    
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()