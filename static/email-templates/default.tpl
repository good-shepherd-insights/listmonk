<!doctype html>
<html>
    <head>
        <title>{{ .Campaign.Subject }}</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1">
        <base target="_blank">
        <style>
            body {
                background-color: #faf9f7;
                font-family: Onest, 'Helvetica Neue', 'Segoe UI', Helvetica, sans-serif;
                font-size: 16px;
                line-height: 26px;
                margin: 0;
                padding: 0 12px;
                color: #45474d;
            }

            h1, h2, h3, h4, strong {
                color: #16171b;
            }

            pre {
                background: #f4f3ef;
                padding: 2px;
            }

            table {
                width: 100%;
                border: 1px solid #e7e5e0;
            }
            table td {
                border-color: #e7e5e0;
                padding: 5px;
            }

            .wrap {
                background-color: #fff;
                box-sizing: border-box;
                padding: 32px;
                max-width: 560px;
                margin: 0 auto;
                border: 1px solid #e7e5e0;
                border-radius: 20px;
            }

            .button {
                background: #ffb612;
                border: 1px solid #e09c00;
                border-radius: 999px;
                text-decoration: none !important;
                color: #16171b !important;
                font-weight: 600;
                padding: 10px 22px;
                display: inline-block;
            }
            .button:hover {
                background: #f2a900;
            }

            .footer {
                text-align: center;
                font-size: 13px;
                color: #6a6c72;
            }
                .footer a {
                    color: #6a6c72;
                    margin-right: 5px;
                }

            .gutter {
                padding: 30px;
            }

            img {
                max-width: 100%;
                height: auto;
            }

            a {
                color: #16171b;
            }
                a:hover {
                    color: #45474d;
                }
            @media screen and (max-width: 600px) {
                .wrap {
                    max-width: auto;
                }
                .gutter {
                    padding: 10px;
                }
            }
        </style>
    </head>
<body style="background-color: #faf9f7;font-family: Onest, 'Helvetica Neue', 'Segoe UI', Helvetica, sans-serif;font-size: 16px;line-height: 26px;margin: 0;padding: 0 12px;color: #45474d;">
    <div class="gutter" style="padding: 30px;">&nbsp;</div>
    <div class="wrap" style="background-color: #fff;box-sizing: border-box;padding: 32px;max-width: 560px;margin: 0 auto;border: 1px solid #e7e5e0;border-radius: 20px;">
        {{ template "content" . }}
    </div>
    
    <div class="footer" style="text-align: center;font-size: 13px;color: #6a6c72;">
        <p>
            <a href="{{ UnsubscribeURL }}" style="color: #6a6c72;">{{ L.T "globals.buttons.unsubscribe" }}</a>
            &nbsp;&nbsp;
            <a href="{{ MessageURL }}" style="color: #6a6c72;">{{ L.T "email.viewInBrowser" }}</a>
        </p>
    </div>
    <div class="gutter" style="padding: 30px;">&nbsp;{{ TrackView }}</div>
</body>
</html>
