import React from 'react'
import { toast } from 'react-toastify';

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "4d55c70a-aec9-401d-a46f-3a1f51db6d52");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Message sent successfully!");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message || "Something went wrong");
      setResult("");
    }
  };

  return (
    <div className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden 
             transition-all duration-700 ease-out 
             hover:scale-[1.02] hover:shadow-2xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-white' id='Contact'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
        Contact{' '}
        <span className='underline underline-offset-4 decoration-1 font-light'>
          With Us
        </span>
      </h1>
      <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>
        Building Tomorrow, One Second at a Time.
      </p>

      <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>
        <div className='flex flex-wrap'>
          <div className='w-full md:w-1/2 text-left'>
            Your Name
            <input
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2 
                         focus:outline-none focus:border-blue-500 
                         focus:ring-2 focus:ring-blue-300 
                         transition-all duration-300'
              type="text"
              name='Name'
              placeholder='Your Name'
              required
            />
          </div>

          <div className='w-full md:w-1/2 text-left md:pl-4'>
            Your Email
            <input
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2 
                         focus:outline-none focus:border-blue-500 
                         focus:ring-2 focus:ring-blue-300 
                         transition-all duration-300'
              type="email"
              name='email'
              placeholder='Your Email'
              required
            />
          </div>
        </div>

        <div className='my-6 text-left'>
          Message
          <textarea
            className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none
                       focus:outline-none focus:border-blue-500 
                       focus:ring-2 focus:ring-blue-300 
                       transition-all duration-300'
            name="Message"
            placeholder='Message'
            required
          ></textarea>
        </div>

        <button
          className='bg-blue-600 text-white py-2 px-6 mb-10 rounded shadow-md 
                     transition-all duration-300 hover:bg-blue-700 
                     hover:-translate-y-[2px] hover:shadow-lg 
                     active:translate-y-[1px]'
        >
          {result ? result : "Submit"}
        </button>
      </form>
    </div>
  )
}

export default Contact
