import { useState } from "react";
import Paginator from "../components/Paginator";
import Skeleton from "../components/ui/Skeleton";
import useAuthenticatedQuery from "../hooks/useAuthenticatedQuery";
import axiosInstance from "../config/axiosConfig";
import { fakerAZ } from "@faker-js/faker";
import Button from "../components/ui/Button";


const Todos = () => {
  const dataStr = localStorage.getItem('loggedInUser');
  const userData = dataStr ? JSON.parse(dataStr) : null;
  const [page, setPage] = useState<number>(1);
  const [isGenerating, setIsGenerating] = useState(false);

  const { isPending, data, isFetching, refetch } = useAuthenticatedQuery({
    queryKey: [`todos-page-${page}`],
    url: `/api/todos?pagination[pageSize]=10&pagination[page]=${page}`,
    configObj: {
      headers: {
        Authorization: `Bearer ${userData.jwt}`
      }
    }
  })

  const onPrevClick = () => {
    setPage(page - 1);
    // refetch();
  }
  const onNextClick = () => {
    setPage(page + 1);
    // refetch();
  }

  const generateTodos = async () => {
    console.log("Generating Todos...");

    try {
      setIsGenerating(true);
      for (let i = 0; i < 10; ++i) {
        await axiosInstance.post(`/api/todos`,
          {
            data: {
              title: fakerAZ.word.words(5), description: fakerAZ.lorem.paragraph(2), user: { "connect": userData.user.documentId }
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
  if (isPending) return <Skeleton showButtons={false} count={7} />;

  return (
    <>
      <div className="flex justify-center items-center mb-10">
        <Button onClick={() => generateTodos()} loading={isGenerating} >Generate Todos</Button>
      </div>
      {data?.data?.length ? (data.data.map(({ id, title }: { id: number, title: string }, index: number) => {
        return <div key={id} className="flex items-center justify-between hover:bg-gray-100 duration-300 rounded-md even:bg-gray-100 p-3">
          <p className="w-full font-semibold">{id} - {index + 1} - {title}</p>
        </div>
      }))
        : <h3 className=" text-center text-2xl font-medium text-gray-500 dark:text-gray-400 no-todos animate-bounce">No Todos Found</h3>}


      <Paginator page={page} pageCount={data?.meta.pagination.pageCount} onPrevClick={onPrevClick} onNextClick={onNextClick} total={data?.meta.pagination.total} isLoading={isFetching} />
    </>
  )
}

export default Todos;