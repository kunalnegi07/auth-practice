
export const instant = false;

export default async function USerProfile({params}:any) {

  const {id} = await params;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold">Profile Page</h1>
      <hr/>
      <p className="mt-4">Welcome to your profile! 
        <span className="font-semibold bg-orange-500 text-white px-2 py-1 rounded-md">{id}</span>
        </p>
    </div>
  );
}
