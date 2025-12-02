import connectDB from "@/libs/db";
import Task from "@/models/taskModel";
import { NextResponse } from "next/server";

export async function GET(req, {params}) {
    const {id} = await params;

    try {
        await connectDB();

        const data = await Task.findById(id);

        return NextResponse.json({data}, {status: 200});
    } catch (error) {
        console.log(error)
    }
}

export async function PUT(req, {params}) {
    const {id} = await params;
    const {judulBaru: judul, deskripsiBaru: deskripsi, statusBaru: status} = await req.json();

    try {
        await connectDB();

        await Task.findByIdAndUpdate(id, {judul, deskripsi, status});

        return NextResponse.json({message: "Data berhasil disubah."},{status: 201});
    } catch (error) {
        console.log(error);
    }
}

export async function DELETE(req, {params}) {
    const { id} = await params;

    try {
        await connectDB();

        await Task.findByIdAndDelete(id);
        return NextResponse.json({message: "Data berhasil dihapus."}, {status:200});
    } catch (error) {
        console.log(error);
    }
}