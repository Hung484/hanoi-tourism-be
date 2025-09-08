module.exports = ({ env }) => ({
  // Enable the AWS S3 upload provider if environment variables are set
  upload: {
    config: {
      provider: env('AWS_ACCESS_KEY_ID') ? 'aws-s3' : 'local',
      providerOptions: {
        accessKeyId: env('AWS_ACCESS_KEY_ID'),
        secretAccessKey: env('AWS_ACCESS_SECRET'),
        region: env('AWS_REGION'),
        params: {
          Bucket: env('AWS_BUCKET'),
        },
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },
  // Configure i18n plugin for multilingual content
  i18n: {
    enabled: true,
    defaultLocale: 'en',
    locales: [
      {
        code: 'en',
        name: 'English',
      },
      {
        code: 'vi',
        name: 'Vietnamese',
      },
    ],
  },
});