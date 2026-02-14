export function Footer() {
  return (
    <footer className="bg-gray-900 py-6">
        <h1 className="font-bold uppercase text-center text-3xl text-gray-300">Important Links</h1>
        <div className=" w-11/12 h-auto flex sm:flex-wrap flex-col sm:flex-row justify-around items-center mx-auto">
            <div className="my-3.5 min-h-40 w-fit sm:w-2/6 flex flex-col items-center sm:border-r-2 sm:border-gray-400">
                <img className="max-h-40 w-full sm:w-auto" src="/imgs/aps.png" />
                <h2 className="text-2xl w-1/3 text-gray-300 text-center">APS</h2>
                <h5>Near TATA Moters, Raipur road Chhirha, Kawardha(C.G.)</h5>
            </div>
            <div className="my-3.5 min-h-40 w-fit sm:w-2/6 flex flex-col items-center sm:border-r-2 sm:border-gray-400">
                <h2 className="text-2xl w-1/3 text-gray-300 text-center">Admission Process</h2>
            </div>
            <div className="my-3.5 min-h-40 w-fit sm:w-2/6 flex flex-col items-center">
                <h2 className="text-2xl w-1/3 text-gray-300 text-center">Admission Process</h2>
            </div>
        </div>
        </footer>
  );
}