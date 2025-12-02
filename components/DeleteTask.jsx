"use client";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const DeleteTask = ({id}) => {
  const router = useRouter();

  const deleteTask = async () =>{
    try {
      const res = await fetch(`http://localhost:3000/api/tasks/${id}`,{
        method: "DELETE",
      });

      if(res.ok){
        router.refresh();
        toast.success("data Berhasil dihapus");
      }

    } catch (error) {
      console.log(error);
      
    }
  }

  return (
    <div>
      <i className="ri-delete-bin-fill ri-2x text-red-400 cursor-pointer hover:text-red-300" onClick={() => confirm("Apakah kamu yakin?") ? deleteTask() : ""}></i>
    </div>
  )
}

export default DeleteTask
