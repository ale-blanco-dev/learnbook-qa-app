import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

type Resultado = { total: number; fallidos: string[] };
type Dependencias = { suites: string[]; ejecutar: (suite: string) => Promise<Resultado> };

export function crearServidor({ suites, ejecutar }: Dependencias) {
  const servidor = new McpServer({ name: 'suites', version: '1.0.0' });

  servidor.registerTool(
    'ejecutar_suite',
    {
      description: 'Ejecuta una suite registrada y devuelve los tests fallidos. No acepta rutas ni comandos.',
      inputSchema: { suite: z.string().describe(`Una de: ${suites.join(', ')}`) },
      outputSchema: { total: z.number(), fallidos: z.array(z.string()), veredicto: z.enum(['verde', 'rojo', 'sin evidencia']) },
      annotations: { readOnlyHint: false, destructiveHint: false },
    },
    async ({ suite }) => {
      if (!suites.includes(suite)) {
        return {
          isError: true,
          content: [{ type: 'text', text: `No existe la suite "${suite}". Disponibles: ${suites.join(', ')}` }],
        };
      }
      const { total, fallidos } = await ejecutar(suite);
      // El veredicto lo calcula el servidor. Cero tests no es verde.
      const veredicto = total === 0 ? 'sin evidencia' : fallidos.length ? 'rojo' : 'verde';
      const salida = { total, fallidos, veredicto };
      return { structuredContent: salida, content: [{ type: 'text', text: JSON.stringify(salida) }] };
    },
  );

  return servidor;
}
