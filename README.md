
README: פרויקט גלריית תמונות
ברוכים הבאים לפרויקט גלריית התמונות! יישום זה נוצר כדי להציג ולנהל תמונות באופן יעיל, עם יכולות מקיפות של שליפת נתונים, סינון, חיפוש, ניווט ועיצוב רספונסיבי.

טכנולוגיות מרכזיות
היישום נבנה תוך שימוש בטכנולוגיות הבאות:

פרונטאנד:

React: ספריית JavaScript לבניית ממשקי משתמש דינמיים ואינטראקטיביים.

Redux: ספרייה לניהול מצב גלובלי (Global State), המבטיחה זרימת נתונים עקבית ומבוקרת.

Tailwind CSS: פריימוורק CSS מודרני המאפשר עיצוב מהיר ורספונסיבי ישירות בקוד ה-HTML.

JavaScript "וניל": שימוש בקוד JavaScript טהור עבור בקשות לשרת לפני טעינת האפליקציה.

בקאנד:

Node.js: סביבת ריצה לצד השרת.

Express.js: פריימוורק מהיר ומינימליסטי לבניית השרת.

התחלת עבודה
כדי להפעיל את הפרויקט, עליך להריץ את השרת והפרונטאנד בנפרד.

הפעלת השרת:

Bash

npm start
הפעלת הפרונטאנד:

Bash

npm run dev
ארכיטקטורה וזרימת נתונים
היישום בנוי על עקרונות של זרימת נתונים חד-כיוונית וניהול מצב יעיל:

טעינת נתונים ראשונית: לפני שהקומפוננטה הראשית של האפליקציה (App) מתרנדרת, היישום מבצע בקשה אסינכרונית לשרת. המטרה היא להביא את הנתונים הראשוניים של התמונות מראש, כדי להבטיח שהמשתמש יראה תוכן מיד עם טעינת הדף, ללא זמני המתנה מיותרים.

ניהול מצב גלובלי (Redux): הנתונים מהשרת נטענים למאגר הנתונים הגלובלי של Redux. גישה זו מאפשרת לכל קומפוננטה ביישום לגשת לנתונים העדכניים ולעדכן אותם באופן עקבי ומבוקר, מה שמבטיח סינכרון מושלם בין כל חלקי היישום.

תכונות עיקריות
פגינציה (Pagination): הפרויקט מטפל בפגינציה ישירות בצד השרת, ומבטיח טעינה מהירה ויעילה של דפי תמונות גדולים, עם לחצני Next ו-Prev לנוחות המשתמש.

חיפוש וסינון: היישום כולל יכולות חיפוש ומיון מתקדמות, המאפשרות למשתמשים לסנן תמונות לפי תאריך וכמות הורדות  שונות.

רספונסיביות: העיצוב של הגלריה מתאים את עצמו באופן מלא לגדלים שונים של מסכים, כולל מחשבים שולחניים, טאבלטים וטלפונים ניידים.

טיפול בתמונות: היישום מטפל בהצגת התמונות בצורה יעילה ומותאמת, תוך שמירה על איכות תצוגה אופטימלית.




 Image Gallery Project
Welcome to the Image Gallery project! This application was created to efficiently display and manage images, with comprehensive capabilities for data fetching, filtering, searching, navigation, and responsive design.

Key Technologies
The application was built using the following technologies:

Frontend:

React: A JavaScript library for building dynamic and interactive user interfaces.

Redux: A library for global state management, ensuring a consistent and controlled data flow.

Tailwind CSS: A modern CSS framework that enables fast and responsive design directly within the HTML code.

Vanilla JavaScript: Used for server requests before the app loads to ensure a seamless user experience.

Backend:

Node.js: A JavaScript runtime environment for building server-side applications.

Express.js: A fast and minimalist web framework for building the server.

Getting Started
To run the project, you need to start the server and the frontend separately.

Run the Server:

Bash

npm start
Run the Frontend:

Bash

npm run dev
Architecture and Data Flow
The application is built on the principles of unidirectional data flow and efficient state management:

Initial Data Loading: Before the main application component (App) renders, the application makes an asynchronous request to the server. The goal is to fetch the initial image data in advance, ensuring that the user sees content immediately upon page load without unnecessary waiting times.

Global State Management (Redux): The data from the server is loaded into the Redux global state store. This approach allows any component in the application to access and update the latest data in a consistent and controlled manner, which ensures perfect synchronization between all parts of the application.

Key Features
Pagination: The project handles pagination directly on the server side, ensuring fast and efficient loading of large image pages, with Next and Back buttons for user convenience.

Search and Filtering: The application includes advanced search and sorting capabilities, allowing users to filter images by different categories.

Responsiveness: The gallery's design is fully responsive, adapting seamlessly to various screen sizes, including desktops, tablets, and mobile phones.

Image Handling: The application handles image display efficiently, maintaining optimal viewing quality.




