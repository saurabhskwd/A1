export default function Home() {
  return (
      <main className="w-full">
       {/* corausal image here */}
        <div className="flex justify-around h-fit overflow-hidden">
            
        <img className="w-full h-96 object-cover" src="/imgs/s1.jpg" alt="Hero Image" />
        <img className="w-full h-96 object-cover sm:hidden" src="/imgs/s1.jpg" alt="Hero Image" />
        </div>
        {/*welcome to school here */}
         <div className="bg-white grid justify-center h-fit pt-6 pb-12 w-full">
            <h1 className="font-bold uppercase text-center text-3xl">Welcome to School</h1>
            <div className="mx-auto p-6 items-center flex mt-20 space-x-10 flex-col sm:flex-row sm:max-w-8/12">
                <img className="w-80 h-96 border rounded-3xl shadow-2xs" src="/imgs/principal.webp" alt="School Image" />
                <p className="text-center">Lorem ipsum dolot amet Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint, necessitatibus! Voluptas natus explicabo magnam, vero dicta magni ab consectetur accusamus libero velit placeat et esse, beatae commodi? Repellat, sapiente excepturi? consectetur adipisicing elit</p>
            </div>
         </div>
       {/* cards here */}
        <div className="bg-blue-100 h-fit items-center pt-6 pb-12">
            <h1 className="font-bold uppercase text-center text-3xl">
                Pillers of the School
            </h1>
            <div className="w-full sm:flex sm:flex-row  my-16 sm:justify-evenly text-center flex flex-col items-center"> 
                <div className="bg-gray-100 w-64 h-fix rounded-2xl mb-6 p-2 sm:mx-8">
                  <img src="/imgs/pd.webp" alt="shri Pawan Dewangan" className="rounded-2xl mb-2.5 max-h-80 max-w-80 "/>
                  <h3 className="font-bold m-2.5">Mr. Pawan Kumar Dewangan</h3>
                  <p className="overflow-auto">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magni, alias consequuntur ipsam voluptatum velit aspernatur mollitia nemo dolorum officiis quo eum, modi esse veritatis enim id maxime nostrum consectetur delectus.</p>
                </div>
                <div className="bg-gray-100 w-64 h-fix rounded-2xl mb-6 p-2 sm:mx-8">
                  <img src="/imgs/sd.webp" alt="shrimati Sarika Dewangan" className="rounded-2xl mb-2.5 max-h-80 max-w-80 "/>
                  <h3 className="font-bold m-2.5">Mrs. Sarika Dewangan</h3>
                  <p className="overflow-auto">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magni, alias consequuntur ipsam voluptatum velit aspernatur mollitia nemo dolorum officiis quo eum, modi esse veritatis enim id maxime nostrum consectetur delectus.</p>
                </div>
                <div className="bg-gray-100 w-64 h-fix rounded-2xl mb-6 p-2 sm:mx-8">
                  <img src="/imgs/pd.webp" alt="shri Pawan Dewangan" className="rounded-2xl mb-2.5 max-h-80 max-w-80 "/>
                  <h3 className="font-bold m-2.5">Mr. Pawan Kumar Dewangan</h3>
                  <p className="overflow-auto">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magni, alias consequuntur ipsam voluptatum velit aspernatur mollitia nemo dolorum officiis quo eum, modi esse veritatis enim id maxime nostrum consectetur delectus.</p>
                </div>
                <div className="bg-gray-100 w-64 h-fix rounded-2xl mb-6 p-2 sm:mx-8">
                  <img src="/imgs/pd.webp" alt="shri Pawan Dewangan" className="rounded-2xl mb-2.5 max-h-80 max-w-80 "/>
                  <h3 className="font-bold m-2.5">Mr. Pawan Kumar Dewangan</h3>
                  <p className="overflow-auto">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magni, alias consequuntur ipsam voluptatum velit aspernatur mollitia nemo dolorum officiis quo eum, modi esse veritatis enim id maxime nostrum consectetur delectus.</p>
                </div>
            </div>
        </div>
    </main>
  );
}
