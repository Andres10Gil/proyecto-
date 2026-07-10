// app/api/localidades/route.js
import { NextResponse } from 'next/server';
import LocalidadModel from '../../../models/localidadModel';

// Petición GET: Devuelve todas las localidades
export async function GET() {
  try {
    const localidades = await LocalidadModel.getAll();
    return NextResponse.json(localidades);
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener localidades' },
      { status: 500 }
    );
  }
}

// Petición POST: Crea una nueva localidad
export async function POST(request) {
  try {
    const { Cod_Localidad, Localidad } = await request.json();

    await LocalidadModel.create(Cod_Localidad, Localidad);

    return NextResponse.json(
      { message: 'Localidad creada con éxito' },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al crear localidad' },
      { status: 500 }
    );
  }
}