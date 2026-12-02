import { colors } from "@/styles/tokens";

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
            background-color: ${colors.surface};
        }

        .hospital-pin {
            width: 30px;
            height: 30px;
            padding: 0;
            border: 3px solid ${colors.surface};
            border-radius: 50%;
            color: ${colors.surface};
            font-size: 18px;
            font-weight: bold;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
            cursor: pointer;
        }

        #map.error {
            box-sizing: border-box;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: ${colors.surface};
            color: ${colors.body};
            font-family: sans-serif;
            text-align: center;
        }
    </style>
</head>

<body>
    <div id="map"></div>

    <script>
        let map = null;
        let facilities = [];

        // 현재 지도에 표시 중인 핀을 ID로 보관합니다.
        const overlays = new Map();

        function sendMessage(payload) {
            if (window.ReactNativeWebView) {
                window.ReactNativeWebView.postMessage(
                    JSON.stringify(payload)
                );
            }
        }

        function showError(message) {
            const container = document.getElementById("map");

            container.className = "error";
            container.textContent = message;

            sendMessage({
                type: "error",
                message: message
            });
        }

        function getPinColor(facility) {
            if (
                facility.isDeliveryHospital &&
                facility.hasNestepDoctor
            ) {
                return "${colors["map-both"]}";
            }

            return facility.hasNestepDoctor
                ? "${colors["map-nestep"]}"
                : "${colors["map-delivery"]}";
        }

        function renderVisiblePins() {
            if (!map) return;

            const bounds = map.getBounds();
            const visibleIds = new Set();

            facilities.forEach(function (facility) {
                const position = new kakao.maps.LatLng(
                    facility.latitude,
                    facility.longitude
                );

                if (!bounds.contain(position)) return;

                visibleIds.add(facility.id);

                // 이미 표시한 핀은 다시 만들지 않습니다.
                if (overlays.has(facility.id)) return;

                const button = document.createElement("button");

                button.type = "button";
                button.className = "hospital-pin";
                button.textContent = "+";
                button.style.backgroundColor = getPinColor(facility);
                button.setAttribute("aria-label", facility.name);
                button.title = facility.name;

                button.addEventListener("click", function (event) {
                    event.stopPropagation();
                    kakao.maps.event.preventMap();

                    sendMessage({
                        type: "select",
                        id: facility.id
                    });
                });

                const overlay = new kakao.maps.CustomOverlay({
                    position: position,
                    content: button,
                    clickable: true,
                    yAnchor: 1
                });

                overlay.setMap(map);
                overlays.set(facility.id, overlay);
            });

            // 현재 범위에서 벗어나거나 필터에서 제외된 핀 제거
            overlays.forEach(function (overlay, id) {
                if (!visibleIds.has(id)) {
                    overlay.setMap(null);
                    overlays.delete(id);
                }
            });
        }

        // React Native가 병원 데이터를 전달할 때 호출합니다.
        window.setFacilities = function (nextFacilities) {
            overlays.forEach(function (overlay) {
                overlay.setMap(null);
            });

            overlays.clear();
            facilities = nextFacilities;

            renderVisiblePins();
        };

        const sdk = document.createElement("script");

        sdk.src =
            "https://dapi.kakao.com/v2/maps/sdk.js" +
            "?appkey=${encodedKey}&autoload=false";

        sdk.onload = function () {
            if (!window.kakao || !window.kakao.maps) {
                showError("카카오 지도 SDK를 사용할 수 없습니다.");
                return;
            }

            kakao.maps.load(function () {
                try {
                    map = new kakao.maps.Map(
                        document.getElementById("map"),
                        {
                            center: new kakao.maps.LatLng(
                                37.49795,
                                127.02762
                            ),
                            level: 5
                        }
                    );

                    // 지도 이동과 확대·축소가 끝나면 핀 갱신
                    kakao.maps.event.addListener(
                        map,
                        "idle",
                        renderVisiblePins
                    );

                    // 카카오 지도 click은 드래그가 아닌 빈 곳 탭에서만 발생합니다.
                    kakao.maps.event.addListener(map, "click", function () {
                        sendMessage({ type: "deselect" });
                    });

                    sendMessage({ type: "ready" });
                } catch (error) {
                    showError("지도 생성 오류: " + String(error));
                }
            });
        };

        sdk.onerror = function () {
            showError(
                "카카오 SDK 로딩 실패: 키, 도메인, 네트워크를 확인하세요."
            );
        };

        document.head.appendChild(sdk);
    </script>
</body>
</html>
`;
}