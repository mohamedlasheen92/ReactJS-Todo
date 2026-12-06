import Button from "./ui/Button";
import axiosInstance from "../config/axiosConfig";
import Skeleton from "./ui/Skeleton";
import Modal from "./ui/Modal";
import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react";
import Input from "./ui/Input";
import Textarea from "./ui/TextArea";
import type { ITodo } from "../interfaces";
import useAuthenticatedQuery from "../hooks/useAuthenticatedQuery";
import { fakerAZ } from '@faker-js/faker';
import { initFlowbite } from "flowbite";



const TodoList = () => {
  // *** States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState<ITodo>({
    id: 0,
    documentId: '',
    title: '',
    description: ''
  });
  const [removedTodo, setRemovedTodo] = useState<ITodo>({
    id: 0,
    documentId: '',
    title: '',
    description: ''
  });
  const [addedTodo, setAddedTodo] = useState<ITodo>({
    id: 0,
    documentId: '',
    title: '',
    description: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const dataStr = localStorage.getItem('loggedInUser');
  const userData = dataStr ? JSON.parse(dataStr) : null;

  const { isPending, data, refetch } = useAuthenticatedQuery({
    queryKey: ['todo'],
    url: "/api/users/me?populate=todos",
    configObj: {
      headers: {
        Authorization: `Bearer ${userData.jwt}`
      }
    }
  })


  // *** Handlers

  // Edit Modal
  const closeEditModal = () => {
    setIsEditModalOpen(false);
  }
  const openEditModal = (todo: ITodo) => {
    setIsEditModalOpen(true);
    setUpdatedTodo(todo);
  }
  const handleEditing = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { title, description, documentId } = updatedTodo;
    try {
      setIsEditing(true);
      const { status } = await axiosInstance.put(`/api/todos/${documentId}`, { data: { title, description } }, {
        headers: {
          Authorization: `Bearer ${userData.jwt}`
        }
      })
      if (status === 200) {
        refetch();
        closeEditModal();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsEditing(false);
    }
  }
  // Add modal
  const closeAddModal = () => {
    setIsAddModalOpen(false);
  }
  const openAddModal = () => {
    setAddedTodo({
      title: '',
      description: ''
    })
    setIsAddModalOpen(true);
  }
  const handleAdding = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { title, description } = addedTodo;
    try {
      setIsAdding(true);
      const { status } = await axiosInstance.post(`/api/todos`,
        {
          data: {
            title, description, user: { "connect": userData.user.documentId }
          }
        }, {
        headers: {
          Authorization: `Bearer ${userData.jwt}`
        }
      })
      if (status === 201) {
        refetch();
        closeAddModal();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsAdding(false);
    }
  }
  const handleOnchangeAddition = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setAddedTodo({
      ...addedTodo,
      [name]: value
    })
  }
  // Remove Modal
  const closeRemoveModal = () => {
    setIsRemoveModalOpen(false);
  }
  const openRemoveModal = (todo: ITodo) => {
    setIsRemoveModalOpen(true);
    setRemovedTodo(todo)
  }
  const handleRemoving = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { documentId } = removedTodo;
    try {
      setIsRemoving(true);
      const { status } = await axiosInstance.delete(`/api/todos/${documentId}`, {
        headers: {
          Authorization: `Bearer ${userData.jwt}`
        }
      })
      if (status === 204) {
        refetch();
        closeRemoveModal();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsRemoving(false);
    }
  }

  const handleOnchange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setUpdatedTodo({
      ...updatedTodo,
      [name]: value
    })
  }


  const generateTodos = async () => {
    console.log("Generating Todos...");

    try {
      setIsGenerating(true);
      for (let i = 0; i < 20; ++i) {
        await axiosInstance.post(`/api/todos`,
          {
            data: {
              title: fakerAZ.word.words(5), description: fakerAZ.lorem.paragraph(2), user: { "connect": [userData.user.documentId] }
            }
          }, {
          headers: {
            Authorization: `Bearer ${userData.jwt}`
          }
        })

      }
      refetch();
    } catch (error) {
      console.log(error);
    } finally {
      setIsGenerating(false);
    }


  }

  useEffect(() => {
    initFlowbite();          // re-scan the DOM for data-popover, data-modal, and so on
  });
  if (isPending) return <Skeleton />;

  return (
    <>
      {/* Rendering Todos */}
      <div className="space-y-1 mb-20">
        <div className="mb-6 w-fit flex items-center mx-auto space-x-3">
          <Button onClick={() => openAddModal()} loading={isAdding}>Post a New Todo</Button>
          <Button onClick={() => generateTodos()} variant={"outline"} loading={isGenerating}>Generate Todos</Button>
        </div>

        {data?.todos?.length ? (data.todos.map((todo: ITodo) => {
          return (
            <div key={todo.id} className="flex items-center justify-between hover:bg-gray-100 duration-300 rounded-md even:bg-gray-100 p-3">
              <div className="w-full">
                <p
                  className="w-fit font-semibold cursor-pointer"
                  data-popover-target={`popover-todo-${todo.id}`}
                  data-popover-trigger="hover"
                  data-popover-placement="top"
                >
                  {todo.title}
                </p>

                <div
                  data-popover
                  id={`popover-todo-${todo.id}`}
                  role="tooltip"
                  className="absolute z-10 invisible inline-block w-60 text-xs bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 transition-opacity duration-300 dark:bg-gray-800 dark:border-gray-600"
                >
                  <div className="px-3 py-2 bg-gray-100 border-b border-gray-200 rounded-t-lg dark:bg-gray-700 dark:border-gray-600">
                    <h3 className="font-semibold text-gray-900 wrap-break-word dark:text-white">{todo.title}</h3>
                  </div>
                  <div className="px-3 py-2">
                    <p className="text-gray-700 wrap-break-word line-clamp-6 dark:text-gray-300">
                      {todo.description || "No description"}
                    </p>
                  </div>
                  <div data-popper-arrow></div>
                </div>
              </div>

              <div className="flex items-center justify-end w-full space-x-3">
                <Button size={"sm"} onClick={() => openEditModal(todo)}>Edit</Button>
                <Button size={"sm"} variant={"danger"} onClick={() => openRemoveModal(todo)}>Remove</Button>
              </div>
            </div>
          );
        })) : (
          <h3 className="text-center text-2xl font-medium text-gray-500 dark:text-gray-400 no-todos animate-bounce">No Todos Found</h3>
        )}
      </div>


      {/* Edit a todo MODAL */}
      <Modal isOpen={isEditModalOpen} closeModal={() => closeEditModal()} title="Editing a Todo">
        <form className="space-y-3" onSubmit={(event) => handleEditing(event)}>
          <Input name="title" value={updatedTodo.title} onChange={(event) => handleOnchange(event)} />
          <Textarea name="description" value={updatedTodo.description || ''} onChange={(event) => handleOnchange(event)} />
          <div className="flex space-x-3 justify-end">
            <Button loading={isEditing}>Done</Button>
            <Button type="button" variant={"cancel"} onClick={() => closeEditModal()}>Cancel</Button>
          </div>
        </form>
      </Modal>

      {/* Remove a todo MODAL */}
      <Modal isOpen={isRemoveModalOpen} closeModal={() => closeRemoveModal()} title="Remove a Todo">
        <form className="space-y-3" onSubmit={(event) => handleRemoving(event)}>
          <p className="text-sm leading-6 text-gray-600 dark:text-gray-500">
            Are you sure you want to remove this todo?{" "}
            <span className="font-medium text-red-600 dark:text-red-400">
              This action cannot be undone.
            </span>
          </p>
          <div className="flex space-x-3 justify-end">
            <Button variant={"danger"} loading={isRemoving}>Yes, Remove</Button>
            <Button type="button" variant={"cancel"} onClick={() => closeRemoveModal()}>Cancel</Button>
          </div>
        </form>
      </Modal>

      {/* Add a todo MODAL */}
      <Modal isOpen={isAddModalOpen} closeModal={() => closeAddModal()} title="Add a New Todo">
        <form className="space-y-3" onSubmit={(event) => handleAdding(event)}>
          <Input name="title" value={addedTodo.title} onChange={(event) => handleOnchangeAddition(event)} />
          <Textarea name="description" value={addedTodo.description || ''} onChange={(event) => handleOnchangeAddition(event)} />
          <div className="flex space-x-3 justify-end">
            <Button loading={isAdding}>Done</Button>
            <Button type="button" variant={"cancel"} onClick={() => closeAddModal()}>Cancel</Button>
          </div>
        </form>
      </Modal>

    </>
  );
};

export default TodoList;
