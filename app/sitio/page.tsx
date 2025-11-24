import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Edit, Trash } from "lucide-react";


export default function InventoryUI() {
  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Formulario - Registrar elemento</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div className="md:col-span-1">
              <Label htmlFor="name">Nombre</Label>
              <Input id="name" name="name" placeholder="Ej: Cuadernos" />
            </div>

            <div className="md:col-span-1">
              <Label htmlFor="qty">Cantidad</Label>
              <Input id="qty" name="qty" type="number" min={1} placeholder="1" />
            </div>

            <div className="md:col-span-1">
              <Label htmlFor="description">Descripción</Label>
              <Textarea id="description" name="description" rows={1} placeholder="Detalles opcionales" />
            </div>

            <div className="md:col-span-3 flex gap-2">
              <Button type="button" className="flex items-center">
                <Plus className="mr-2 h-4 w-4" /> Agregar
              </Button>
              <Button variant="ghost" type="button">
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Lista */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de elementos</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Cantidad</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Ejemplo visual (estático) */}
              <TableRow>
                <TableCell className="font-medium">Ejemplo</TableCell>
                <TableCell>10</TableCell>
                <TableCell>Descripción de prueba</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive">
                      <Trash className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}