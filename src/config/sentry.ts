import * as Sentry from "@sentry/node";


Sentry.init({

    // dsn: process.env.SENTRY_DSN,
      dsn: "https://4734ea28f70ddd77ab6e9ad97d2f0886@o4511860476018688.ingest.us.sentry.io/4511860487815168",


    environment: process.env.NODE_ENV,

    tracesSampleRate: 1.0,

});