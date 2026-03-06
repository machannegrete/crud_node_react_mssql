import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function GraficPrice({ datos }) {
  // Recharts necesita un array de objetos (justo lo que devuelve tu API)
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={datos}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="title" hide /> {/* Ocultamos los nombres largos */}
          <YAxis />
          <Tooltip />
          <Bar dataKey="price" fill="#1976d2" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}