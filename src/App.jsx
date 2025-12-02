import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import WelcomeMessage from "./components/WelcomeMessage";

export default function App() {

  localStorage.setItem("notes", JSON.stringify([{heading: 'Welcome to Notes App', content: 'You can add Your Notes here, Thank You'}]));

  const [task, setTask] = useState(() => {
    const savedNotes = localStorage.getItem('notes');

    if(savedNotes) {
      return JSON.parse(savedNotes);
    } else {
      return [];
    }
  });

  console.log(task)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submitHandler = (data) => {

    const copyTask = [...task];
    copyTask.push(data);

    // console.log(copyTask)

    setTask(copyTask);

    reset()
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(task));
  }, [task])

  return (
    <div>
    <div className=" lg:flex h-screen">
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="flex p-10 flex-col gap-5 lg:w-2/5"
      >
        <h1 className="font-bold text-3xl">Add Notes</h1>
        <input
          type="text"
          placeholder="Add Note Heading"
          className="font-medium w-full px-5 py-2 border-2 border-white rounded"
          {...register("heading", { required: "Heading is required" })}
        />
        <p className="text-red-600 text-sm -mt-4 px-5 font-bold">
          {errors.heading?.message}
        </p>
        <textarea
          placeholder="Add Note Content"
          className="font-medium px-5 py-4 border-2 border-white rounded w-full"
          {...register("content", {
            required: "Content must be min length of 4",
            minLength: { value: 4, message: "Min length is 4" },
          })}
        />
        <p className="text-red-600 text-sm -mt-4 px-5 font-bold">
          {errors.content?.message}
        </p>
        <button
          className="px-5 py-2 mb-5 active:bg-gray-400 active:scale-98 font-medium bg-white text-black cursor-pointer rounded"
          type="submit"
        >
          Add Note
        </button>
      </form>
      <div className="p-10 lg:border-l-2 lg:w-3/5">
        <h1 className="text-3xl font-bold">Recent Notes</h1>
        <div
          id="view-notes"
          className="flex flex-wrap gap-10 mt-5 overflow-auto h-full"
        >
          {task.map((task, idx) => {
            return (
              <div
                key={idx}
                id="note"
                className="flex justify-between items-center flex-col h-60 w-80 lg:w-60 md:w-79 lg:h-65 overflow-auto bg-white rounded-2xl p-6"
              >
                <div>
                  <h1 className="leading-6 text-black font-bold text-2xl ">
                    {task.heading}
                  </h1>
                  <p className="text-gray-600 font-medium pt-3 text-lg">
                    {task.content}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="bg-red-500 font-bold px-5 py-1 cursor-pointer active:scale-95 rounded"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
      </div>
      {/* <WelcomeMessage/> */}
    </div>
  );
}
