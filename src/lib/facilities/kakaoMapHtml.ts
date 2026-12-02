export function createKakaoMapHtml(jsKey: string): string {
    const encodedKey = encodeURIComponent(jsKey);

    return `
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8" />
    <meta
        name="viewport"
        content="width=device-width, initial-scale=1"
    />

    <style>
        html, body, #map {
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
        }

        #map.error {
            box-sizing: border-box;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: #DDE8EB;
            color: #425D69;
            font-family: sans-serif;
            text-align: center;
        }
    </style>
</head>

<body>
    <div id="map"></div>

    <script>
        function report(message) {
            if (window.ReactNativeWebView) {
                window.ReactNativeWebView.postMessage(message);
            }
        }

        function showError(message) {
            const container = document.getElementById("map");

            container.className = "error";
            container.textContent = message;

            report(message);
        }

        const sdk = document.createElement("script");

        sdk.src =
            "https://dapi.kakao.com/v2/maps/sdk.js" +
            "?appkey=${encodedKey}&autoload=false";

        sdk.onload = function () {
            if (!window.kakao || !window.kakao.maps) {
                showError("카카오 지도 SDK를 사용할 수 없습니다.");
                return;
            }

            window.kakao.maps.load(function () {
                try {
                    new window.kakao.maps.Map(
                        document.getElementById("map"),
                        {
                            center: new window.kakao.maps.LatLng(
                                37.5665,
                                126.9780
                            ),
                            level: 5
                        }
                    );

                    report("카카오 지도 생성 완료");
                } catch (error) {
                    showError("지도 생성 오류: " + String(error));
                }
            });
        };

        sdk.onerror = function () {
            showError(
                "카카오 SDK 로딩 실패: 키, 도메인 인증, 네트워크를 확인하세요."
            );
        };

        document.head.appendChild(sdk);
    </script>
</body>
</html>
`;
}