import LeadForm from './components/LeadForm';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-400/20 blur-[100px]"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md mb-8 text-center px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6">
          <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
          </svg>
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Supercharge Your Growth</h1>
        <p className="text-lg text-slate-600">
          Join thousands of businesses that trust our platform to drive more leads and close deals faster.
        </p>
      </div>

      <div className="mt-4 sm:mx-auto sm:w-full sm:max-w-xl px-4">
        <LeadForm />
      </div>

      <div className="mt-12 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Acme Corporation. All rights reserved.
      </div>
    </div>
  );
}

export default App;
