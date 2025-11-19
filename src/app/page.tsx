import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { List, QrCode, Users } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const items = [
    {
      href: "/qr",
      icon: QrCode,
      title: "Escanear QR",
      desc: "Acceso rápido al lector de códigos",
    },
    {
      href: "/list",
      icon: List,
      title: "Lista de Asistentes",
      desc: "Ver, buscar y filtrar los grupos",
    },
    {
      href: "/mesas",
      icon: Users,
      title: "Mapa de Mesas",
      desc: "Organización por mesa y familias asignadas",
    },
  ];

  return (
    <main className="max-w-7xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-10">Panel Principal</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item) => (
          <Link key={item.href} href={item.href}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <item.icon className="size-5 mr-2" />
                  {item.title}
                </CardTitle>
                <CardDescription>{item.desc}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button className="cursor-pointer">Acceder</Button>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
