import React from 'react';
import { Mail, MessageSquare } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAdmin } from '../contexts/AdminContext';

const TeamMembers = () => {
  const { t } = useLanguage();
  const { teamMembers } = useAdmin();

  // Don't render if no team members
  if (!teamMembers || teamMembers.length === 0) {
    return (
      <section className="section-spacing bg-white dark:bg-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              {t('team.title')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t('team.subtitle')}
            </p>
          </div>
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">Our team information will be available soon.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-spacing bg-white dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            {t('team.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('team.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-center gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-xl shadow-md overflow-hidden hover-lift transition-colors border border-gray-200 dark:border-gray-600">
              <div className="relative">
                <img
                  src={member.image_url}
                  alt={member.name}
                  className="w-full h-60 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-40"></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{member.name}</h3>
                <p className="text-green-600 dark:text-green-400 font-medium mb-3">{member.role}</p>
                {member.bio && (
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">{member.bio}</p>
                )}
                <div className="flex space-x-3">
                  <a
                    href={`mailto:${member.email}`}
                    className="p-2 bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                  </a>
                  <a
                    href={`https://wa.me/${member.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
 
export default TeamMembers;

// import React from 'react';
// import { Mail, MessageSquare } from 'lucide-react';

// import user1Image from '../assets/team-members/user1.jpg';
// import user2Image from '../assets/team-members/user2.jpg';


// const TeamMembers = () => {
//   const teamMembers = [
//     {
//       name: 'Ousman legse tesma',
//       role: 'Owner',
//       image: user1Image,
//       bio: 'With a deep commitment to ethical recruitment, Ousman founded the agency to connect skilled workers with secure opportunities.',
//       email: 'info@rahaagency.com',
//       whatsapp: '911234567890'
//     },
//     {
//       name: 'OUSMAN YIBRIE MUHAMMED',
//       role: 'Manager',
//       image: user2Image,
//       bio: 'Ousman Yibrie oversees daily operations, ensuring a smooth and supportive process for all our candidates.',
//       email: 'support@rahaagency.com',
//       whatsapp: '910987654321'
//     }
//   ];

//   return (
//     <section className="section-spacing bg-white dark:bg-gray-800 transition-colors">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
//             Meet Our Expert Team
//           </h2>
//           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//             Our experienced professionals are dedicated to making your international employment
//             journey smooth, successful, and secure.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//           {teamMembers.map((member, index) => (
//             <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-xl shadow-md overflow-hidden hover-lift transition-colors border border-gray-200 dark:border-gray-600">
//               {/* ## MODIFIED: Added h-64 and bg-gray-200 to the container */}
//               <div className="relative h-64 bg-gray-200 dark:bg-gray-800">
//                 <img
//                   src={member.image}
//                   alt={member.name}
//                   // ## MODIFIED: Changed object-cover to object-contain and adjusted height/width
//                   className="w-full h-full object-contain"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-40"></div>
//               </div>
//               <div className="p-6">
//                 <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{member.name}</h3>
//                 <p className="text-green-600 dark:text-green-400 font-medium mb-3">{member.role}</p>
//                 <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">{member.bio}</p>
//                 <div className="flex space-x-3">
//                   <a
//                     href={`mailto:${member.email}`}
//                     className="p-2 bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
//                      aria-label="Email"
//                   >
//                     <Mail className="w-5 h-5 text-gray-600 dark:text-gray-300" />
//                   </a>
//                   <a
//                     href={`https://wa.me/${member.whatsapp}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="p-2 bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
//                      aria-label="WhatsApp"
//                   >
//                     <MessageSquare className="w-5 h-5 text-gray-600 dark:text-gray-300" />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TeamMembers;