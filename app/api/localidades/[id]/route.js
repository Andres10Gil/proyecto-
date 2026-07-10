// app/api/localidades/[id]/route.js
import { NextResponse } from 'next/server';
import LocalidadModel from '../../../../models/localidadModel';

// Petición PUT: Actualiza una localidad
export async function PUT(request, { params }) {
  try {
    const { id } = params;

    const { Cod_Localidad, Localidad } = await request.json();

    await LocalidadModel.update(id, Cod_Localidad, Localidad);

    return NextResponse.json(
      { message: 'Registro actualizado con éxito' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al intentar actualizar el registro' },
      { status: 500 }
    );
  }
}

// Petición DELETE: Borra una localidad
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    await LocalidadModel.delete(id);

    return NextResponse.json(
      { message: 'Registro borrado con éxito' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al intentar borrar el registro' },
      { status: 500 }
    );
  }
}