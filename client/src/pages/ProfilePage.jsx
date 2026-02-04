import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext';

const ProfilePage = () => {

    const { authUser, updateProfile } = useContext(AuthContext)

    const [selectedImg, setselectedImg] = useState(null);
    const navigate = useNavigate();
    const [name, setName] = useState(authUser.fullName)
    const [bio, setBio] = useState(authUser.bio)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (!selectedImg) {
                const success = await updateProfile({ fullName: name, bio });
                if (success) navigate('/');
                return;
            }

            const render = new FileReader();
            render.readAsDataURL(selectedImg);
            render.onload = async () => {
                const base64Image = render.result;
                const success = await updateProfile({ profilePic: base64Image, fullName: name, bio });
                if (success) navigate('/');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='min-h-screen bg-[#121212] flex items-center justify-center '>
            <div className='w-5/6 max-w-2xl bg-[#1e1e1e] text-white border border-gray-800 flex items-center justify-between max-sm:flex-col-reverse rounded-lg'>
                <form onSubmit={handleSubmit} className='flex flex-col gap-2 p-10 flex-1'>
                    <h3 className='text-lg'>Profile Details</h3>
                    <label htmlFor="avatar" className='flex- items-center gap-3 cursor pointer'>
                        <input onChange={(e) => setselectedImg(e.target.files[0])}
                            type="file" id="avatar" accept='.png, .jpg, .jpeg' hidden />
                        <img src={selectedImg ? URL.createObjectURL(selectedImg) : assets.avatar_icon} alt="" className={`w-12 h-12 ${selectedImg && 'rounded-full'}`} />
                        Upload profile image
                    </label>
                    <input onChange={(e) => { setName(e.target.value) }} value={name}
                        type="text" placeholder='Your Name' required className='p-2 bg-[#2d2d2d] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500' />
                    <textarea onChange={(e) => setBio(e.target.value)} value={bio} required placeholder='Write Your Bio' className='p-2 bg-[#2d2d2d] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500' rows={4}></textarea>
                    <button type='submit' disabled={loading} className={`bg-linear-to-r from-purple-400 to-violet-600 text-white p-2 rounded-full text-lg cursor-pointer ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        {loading ? 'Saving...' : 'Save'}
                    </button>
                </form>
                <img src={authUser?.profilePic || assets.logo_icon} alt="logo" className={`max-w-44 aspect-square rounded-full mx-10 max-sm:mt-10 ${selectedImg && 'rounded-full'}`} />
            </div>

        </div>
    )
}

export default ProfilePage
