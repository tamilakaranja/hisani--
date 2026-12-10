# Hisani – A Social Platform for Charitable Giving

**Give to people you trust.**

*Making charitable giving more connected, transparent, and accessible.*

## About the Project

Hisani is a social platform designed to make charitable giving easier, more personal, and more trustworthy in Kenya.

The platform combines social networking with charitable fundraising, allowing users to create accounts, share stories, connect with others, and support verified fundraising campaigns.

Unlike traditional fundraising platforms, Hisani incorporates a campaign verification process. Users who want to raise funds must submit relevant organisational information and supporting documents. An administrator reviews each submission before it becomes publicly available for donations.

By combining social interaction, community engagement, and structured fundraising, Hisani aims to create a space where people can connect through giving and support causes they believe in.

## Project Goals

- Make charitable giving more accessible through a social platform.
- Encourage community engagement and generosity.
- Create a more structured and trustworthy campaign submission process.
- Allow users to connect, communicate, and support one another.
- Integrate M-Pesa to make donations convenient for Kenyan users.
- Combine social networking features with charitable fundraising.

## Features

### 1. Landing Page
Introduces Hisani and explains the platform's purpose and functionality.

Includes:
- How It Works section.
- Features section.
- Testimonials.
- About Us section.
- Gallery.
- Support section.
- Contact Us section.
- Account registration and login.

### 2. Home Feed
Provides a central feed where users can view content shared by other accounts.

Features include:
- View posts from followed accounts.
- Create posts with captions.
- Upload up to four photos per post.
- Add emojis to posts.
- Like and comment on posts.
- Repost and share content.
- Create and view stories.
- Add captions to stories.
- Follow other accounts.

### 3. Explore
Allows users to discover other accounts and fundraising campaigns.

Features include:
- Search for existing user accounts.
- Discover available fundraising campaigns.
- Explore different causes and organisations.

### 4. Campaigns
Provides a dedicated space for users to discover, create, manage, and support fundraising campaigns.

Users can:
- Browse active campaigns.
- View campaigns from accounts they follow.
- View their own submitted campaigns.
- Track pending campaign submissions.
- Donate to approved campaigns.

**Campaign Verification Process**

To submit a campaign, users are required to provide:
- Organisation name.
- Supporting documentation proving the organisation exists.
- At least two campaign photos.
- A social media link.
- An explanation of the campaign and its purpose.
- An M-Pesa number for receiving payouts.
- Agreement acknowledging that Hisani receives donations before forwarding them to the campaign owner.

Submitted campaigns are initially marked as pending.

An administrator reviews each submission and can:
- Approve the campaign.
- Reject the campaign.
- Request additional information.

Only approved campaigns become publicly available for donations.

### 5. M-Pesa Donations
Integrates M-Pesa payment functionality to allow users to contribute to fundraising campaigns.

Features include:
- Donate Now functionality.
- M-Pesa payment prompts.
- Integration with the M-Pesa Daraja API.
- Support for campaign donations.

### 6. Messages
Allows users to communicate directly with other accounts through an integrated messaging system.

Users can send and receive messages and have conversations within the platform.



### 7. Notifications
Keeps users updated on activities and interactions involving their accounts.

Notifications include:
- New followers.
- Post likes.
- Comments.
- Reposts.
- Other account interactions.

### 8. User Profile
Provides each user with a personal profile displaying their activity and information.

Features include:
- Customisable profile picture.
- Customisable cover photo.
- Personal bio.
- Followers and following counts.
- Total posts.
- Donation information.
- Giving streak to encourage consistent charitable contributions.

### 9. Settings and Account Security
Allows users to manage their personal information and account settings.

Features include:
- Edit name and display name.
- Update location and bio.
- Change account password.
- Confirm new password.
- Log out securely.

### 10. Admin Dashboard
Provides administrative controls for managing campaign submissions and maintaining the campaign verification process.

Administrators can:
- Review submitted campaigns.
- Approve or reject campaigns.
- Request additional information.
- View approved and rejected campaign submissions.
- Monitor campaigns awaiting review.

### 11. Interactive User Interface
Includes interactive elements designed to make the platform engaging and easy to navigate.

Features include:
- Dark mode.
- Interactive navigation.
- Dynamic notifications.
- Responsive social feed interactions.
- Profile dropdown menu.
- Integrated notification bell.

### 12. Hisani AI Assistant
Includes an integrated chat assistant on the landing page, powered by the Gemini API.

The assistant helps visitors understand Hisani by answering basic questions about:
- What Hisani is and how it works.
- How to create an account.
- How campaigns and donations work.
- How to navigate the platform.
- Other general questions about Hisani.

It provides visitors with quick information and guidance without requiring them to create an account.
## Technologies Used

- **React** – Front-end development and user interface.
- **Vite** – Development environment and build tool.
- **Tailwind CSS** – Styling and responsive layouts.
- **React Router** – Application navigation and routing.
- **Firebase Authentication** – User registration and authentication.
- **Cloud Firestore** – Database and application data management.
- **Cloudinary** – Image uploads and media management.
- **M-Pesa Daraja API** – Payment integration.
- **emoji-picker-react** – Emoji selection for posts.
- **Git** – Version control.
- **GitHub** – Source code management.
- **Vercel** – Application hosting.

## Getting Started

### View the Live Website

Visit Hisani here:

[Open Hisani Website](https://hisanii.vercel.app)

### Run the Project Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/tamilakaranja/hisani--.git
   
   cd hisani--
npm install
npm run dev

## Project Structure

```text
hisani--/
├── api/
├── lib/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AdminMessage.jsx
│   │   ├── AlmostThereBanner.jsx
│   │   ├── AppSidebar.jsx
│   │   ├── AppTopBar.jsx
│   │   ├── CampaignCard.jsx
│   │   ├── CampaignDetailsModal.jsx
│   │   ├── CampaignModal.jsx
│   │   ├── CampaignRow.jsx
│   │   ├── CampaignTabs.jsx
│   │   ├── CategoryChips.jsx
│   │   ├── ChatPanel.jsx
│   │   ├── ChatWidget.jsx
│   │   ├── CommentSection.jsx
│   │   ├── ConversationList.jsx
│   │   ├── CreatePost.jsx
│   │   ├── EditProfileModal.jsx
│   │   ├── Footer.jsx
│   │   ├── hero.jsx
│   │   ├── ImageCropper.jsx
│   │   ├── ImagePicker.jsx
│   │   ├── Navbar.jsx
│   │   ├── PersonCard.jsx
│   │   ├── PostCard.jsx
│   │   ├── ProfileAvatar.jsx
│   │   ├── ReplyBox.jsx
│   │   ├── RightColumn.jsx
│   │   ├── ShareProfileModal.jsx
│   │   ├── StatsStrip.jsx
│   │   ├── StoriesRow.jsx
│   │   ├── TrustStrip.jsx
│   │   ├── UserAvatar.jsx
│   │   └── VerificationFields.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── darktheme/
│   │   └── useDarkTheme.jsx
│   ├── hooks/
│   │   └── useAuthUser.js
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── AdminPage.jsx
│   │   ├── CampaignsPage.jsx
│   │   ├── Contact.jsx
│   │   ├── Donate.jsx
│   │   ├── ExplorePage.jsx
│   │   ├── GalleryPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── MessagesPage.jsx
│   │   ├── NotificationsPage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── SettingsPage.jsx
│   │   ├── SignupPage.jsx
│   │   └── Support.jsx
│   ├── utils/
│   │   ├── admin.js
│   │   ├── cloudinary.js
│   │   ├── comments.js
│   │   ├── follow.js
│   │   ├── messages.js
│   │   ├── notifications.js
│   │   ├── posts.js
│   │   ├── profileImages.js
│   │   └── useUnreadCount.js
│   ├── App.css
│   ├── App.jsx
│   ├── firebase.js
│   ├── index.css
│   ├── main.jsx
│   └── messageService.js
├── .env.local
├── .gitignore
└── eslint.config.js## Project Structure

```text
hisani--/
├── api/
├── lib/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AdminMessage.jsx
│   │   ├── AlmostThereBanner.jsx
│   │   ├── AppSidebar.jsx
│   │   ├── AppTopBar.jsx
│   │   ├── CampaignCard.jsx
│   │   ├── CampaignDetailsModal.jsx
│   │   ├── CampaignModal.jsx
│   │   ├── CampaignRow.jsx
│   │   ├── CampaignTabs.jsx
│   │   ├── CategoryChips.jsx
│   │   ├── ChatPanel.jsx
│   │   ├── ChatWidget.jsx
│   │   ├── CommentSection.jsx
│   │   ├── ConversationList.jsx
│   │   ├── CreatePost.jsx
│   │   ├── EditProfileModal.jsx
│   │   ├── Footer.jsx
│   │   ├── hero.jsx
│   │   ├── ImageCropper.jsx
│   │   ├── ImagePicker.jsx
│   │   ├── Navbar.jsx
│   │   ├── PersonCard.jsx
│   │   ├── PostCard.jsx
│   │   ├── ProfileAvatar.jsx
│   │   ├── ReplyBox.jsx
│   │   ├── RightColumn.jsx
│   │   ├── ShareProfileModal.jsx
│   │   ├── StatsStrip.jsx
│   │   ├── StoriesRow.jsx
│   │   ├── TrustStrip.jsx
│   │   ├── UserAvatar.jsx
│   │   └── VerificationFields.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── darktheme/
│   │   └── useDarkTheme.jsx
│   ├── hooks/
│   │   └── useAuthUser.js
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── AdminPage.jsx
│   │   ├── CampaignsPage.jsx
│   │   ├── Contact.jsx
│   │   ├── Donate.jsx
│   │   ├── ExplorePage.jsx
│   │   ├── GalleryPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── MessagesPage.jsx
│   │   ├── NotificationsPage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── SettingsPage.jsx
│   │   ├── SignupPage.jsx
│   │   └── Support.jsx
│   ├── utils/
│   │   ├── admin.js
│   │   ├── cloudinary.js
│   │   ├── comments.js
│   │   ├── follow.js
│   │   ├── messages.js
│   │   ├── notifications.js
│   │   ├── posts.js
│   │   ├── profileImages.js
│   │   └── useUnreadCount.js
│   ├── App.css
│   ├── App.jsx
│   ├── firebase.js
│   ├── index.css
│   ├── main.jsx
│   └── messageService.js
├── .env.local
├── .gitignore
└── eslint.config.js

## Screenshots

The screenshots below demonstrate the visual design and main features of Hisani.

### Home Feed
![Home Feed](https://raw.githubusercontent.com/tamilakaranja/hisani--/main/screenshots/homepage.png)

### Explore Page
![Explore Page](https://raw.githubusercontent.com/tamilakaranja/hisani--/main/screenshots/explorepage.png)

### Campaigns
![Campaigns](https://raw.githubusercontent.com/tamilakaranja/hisani--/main/screenshots/campaignspage.png)

### Messages
![Messages](https://raw.githubusercontent.com/tamilakaranja/hisani--/main/screenshots/messagespage.png)

### Notifications
![Notifications](https://raw.githubusercontent.com/tamilakaranja/hisani--/main/screenshots/notificationspage.png)

### User Profile
![User Profile](https://raw.githubusercontent.com/tamilakaranja/hisani--/main/screenshots/profilepage.png)

### Admin Dashboard
![Admin Dashboard](https://raw.githubusercontent.com/tamilakaranja/hisani--/main/screenshots/adminpage.png)


## Future Improvements

- Expand campaign verification with additional validation measures.
- Implement live M-Pesa transactions beyond the sandbox environment.
- Improve campaign tracking and donation transparency.
- Enhance the Hisani AI Assistant with more advanced responses and capabilities.
- Expand messaging functionality and introduce additional communication features.
- Introduce more advanced search and filtering options.
- Enhance user notifications and account security.
- Expand analytics and reporting for administrators.
- Introduce additional community engagement features.



## Author

**Tamila Karanja, zindua school**

Developed as a frontend project using React, Firebase, and modern web technologies.

Hosted on Vercel.

**Live Website:** https://hisanii.vercel.app

**GitHub Repository:** https://github.com/tamilakaranja/hisani--
