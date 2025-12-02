import Link from "next/link";
import DeleteTask from "./DeleteTask";
import StatusTask from "./StatusTask";

const getTask = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/tasks", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Gagal get data tasks");
    }

    return res.json();
  } catch (error) {
    console.log(error);
  }
};

const TaskList = async () => {
  const { data } = await getTask();

  return (
    <>
      {data.length === 0 ? (
        <>
          <p className="font-bold mt-10 text-center">Data tidak ada</p>
        </>
      ) : (
        <>
          {data.map((task, index) => (
              <div
                className="mt-10 flex items-center justify-between gap-10"
                key={index}
              >
                <div className="box">
                  <h1
                    className={`font-bold text-lg/loose w-fit ${
                      task.status === "Belum Mulai"
                        ? "text-red-600"
                        : "" || task.status === "Sedang Proses"
                        ? "text-yellow-600"
                        : "" || task.status === "Selesai"
                        ? "text-green-600 line-through"
                        : ""
                    }`}
                  >
                    {task.judul}
                  </h1>
                  <p className="text-sm text-slate-400">{task.deskripsi}</p>
                </div>
                <div className="box flex gap-2 items-center">
                  <StatusTask status={task.status} />
                  <Link href={`/edit-task/${task._id}`}>
                    <i className="ri-pencil-fill ri-2x text-sky-400 cursor-pointer hover:text-sky-300"></i>
                  </Link>

                  <DeleteTask id={task._id} />
                </div>
              </div>
          ))}
        </>
      )}
    </>
  );
};

export default TaskList;
