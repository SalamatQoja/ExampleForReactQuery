// import { useQuery } from '@tanstack/react-query'
// import type { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from 'react'

// function Todos() {
//     const { data, isPending, error } = useQuery({
//         queryKey: ['todos'],
//         queryFn: () => fetch('/api/todos').then(r => r.json()),
//     })

//     if (isPending) return <span>Loading...</span>
//     if (error) return <span>Oops!</span>

//     return <ul>{data.map((t: { id: Key | null | undefined; title: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined }) => <li key={t.id}>{t.title}</li>)}</ul>
// }

// export default Todos
export function Message({
    inProgress,
    message,
}: {
    inProgress?: boolean
    message: { content: string; isQuestion: boolean }
}) {
    return (
        <div
            className={`flex ${message.isQuestion ? 'justify-end' : 'justify-start'}`}
        >
            <div
                className={`max-w-[80%] rounded-lg p-3 ${message.isQuestion
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-gray-800'
                    }`}
            >
                {message.content}
                {inProgress ? '...' : null}
            </div>
        </div>
    )
}