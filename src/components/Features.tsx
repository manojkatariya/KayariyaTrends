import React from 'react';

const TruckIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
    <path d="M1 6C1 5.44772 1.44772 5 2 5H15C15.5523 5 16 5.44772 16 6V15H1V6Z" fill="black"/>
    <path d="M16 8H20.5L23 11.5V15H16V8Z" fill="black"/>
    <circle cx="5.5" cy="17.5" r="2.5" fill="black"/>
    <circle cx="18.5" cy="17.5" r="2.5" fill="black"/>
    <path d="M1 15H3V17H1V15Z" fill="black"/>
    <path d="M8 15H16V17H8V15Z" fill="black"/>
    <path d="M21 15H23V17H21V15Z" fill="black"/>
    <circle cx="5.5" cy="17.5" r="1" fill="#f4ca4a"/>
    <circle cx="18.5" cy="17.5" r="1" fill="#f4ca4a"/>
  </svg>
);

const SecurePaymentIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
    <rect x="1" y="7" width="16" height="11" rx="1.5" fill="black"/>
    <path d="M1 10H17V11.5H1V10Z" fill="#f4ca4a"/>
    <path d="M4 14.5H8V15.5H4V14.5Z" fill="#f4ca4a"/>
    <path d="M10 14.5H12V15.5H10V14.5Z" fill="#f4ca4a"/>
    <path d="M17 11.5C17 11.5 20.5 10 23 10C23 14 20.5 18 17 20C13.5 18 11 14 11 10C13.5 10 17 11.5 17 11.5Z" fill="black" stroke="#f4ca4a" strokeWidth="1.5"/>
    <path d="M14 14.5L16 16.5L20 12.5" stroke="#f4ca4a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SupportIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
    <path d="M12 2C6.47715 2 2 6.47715 2 12V16C2 17.1046 2.89543 18 4 18H5V11C5 11 5 10 6 10H18C19 10 19 11 19 11V18H20C21.1046 18 22 17.1046 22 16V12C22 6.47715 17.5228 2 12 2Z" fill="black"/>
    <rect x="2" y="11" width="4" height="7" rx="1" fill="black"/>
    <rect x="18" y="11" width="4" height="7" rx="1" fill="black"/>
    <path d="M19 18V20C19 20.5523 18.5523 21 18 21H14" stroke="black" strokeWidth="2" strokeLinecap="round"/>
    <path d="M7 12C7 10.8954 7.89543 10 9 10H15C16.1046 10 17 10.8954 17 12V16C17 17.1046 16.1046 18 15 18H11L7 21V12Z" fill="black"/>
    <circle cx="10" cy="14" r="1.5" fill="#f4ca4a"/>
    <circle cx="12" cy="14" r="1.5" fill="#f4ca4a"/>
    <circle cx="14" cy="14" r="1.5" fill="#f4ca4a"/>
  </svg>
);

const ReturnIcon = () => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
    <path d="M11 14.5L5 11V18L11 21.5V14.5Z" fill="black"/>
    <path d="M11 14.5L17 11V18L11 21.5V14.5Z" fill="#333"/>
    <path d="M11 14.5L5 11L11 7.5L17 11L11 14.5Z" fill="#111"/>
    <path d="M11 11L14 9" stroke="#f4ca4a" strokeWidth="1" strokeLinecap="round"/>
    <path d="M8 12.5L11 14.5" stroke="#f4ca4a" strokeWidth="1" strokeLinecap="round"/>
    <path d="M13 5.5C13 5.5 16 2 20 4.5C23.5 6.5 23.5 11.5 20.5 14L17.5 11" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20.5 14H15.5V19" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export function Features() {
  const features = [
    {
      icon: <TruckIcon />,
      title: 'Free\nShipping',
      description: 'for all orders over\n₹999'
    },
    {
      icon: <SecurePaymentIcon />,
      title: 'Secure\nPayments',
      description: '100% trusted\npayment'
    },
    {
      icon: <SupportIcon />,
      title: 'Customer\nSupport',
      description: '24/7 dedicated\nsupport'
    },
    {
      icon: <ReturnIcon />,
      title: '30 days\nreturn',
      description: 'if product have\nissues'
    }
  ];

  return (
    <section className="py-12 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex items-center gap-4 p-6 bg-[#f4ca4a] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow"
            >
              {feature.icon}
              <div>
                <h3 className="text-[18px] font-bold text-gray-900 leading-tight whitespace-pre-line mb-1">
                  {feature.title}
                </h3>
                <p className="text-[13px] text-gray-800 font-medium leading-snug whitespace-pre-line">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
