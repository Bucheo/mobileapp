import { Feather } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { ActivityIndicator, Pressable, View } from "react-native";

import { colors } from "@/styles/tokens";

interface MapControlsProps {
    ready: boolean;
    locating: boolean;
    onLocate: () => void;
    onZoomIn: () => void;
    onZoomOut: () => void;
}

interface ControlButtonProps {
    label: string;
    icon: ComponentProps<typeof Feather>["name"];
    onPress: () => void;
    disabled?: boolean;
    loading?: boolean;
}

function ControlButton({
    label,
    icon,
    onPress,
    disabled,
    loading,
}: ControlButtonProps) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={label}
            disabled={disabled}
            onPress={onPress}
            className="h-[44px] w-[44px] items-center justify-center bg-surface active:bg-mint-soft"
            style={{ opacity: disabled && !loading ? 0.4 : 1 }}
        >
            {loading ? (
                <ActivityIndicator
                    size="small"
                    color={colors["brand-deep"]}
                />
            ) : (
                <Feather name={icon} size={20} color={colors.ink} />
            )}
        </Pressable>
    );
}

export default function MapControls({
    ready,
    locating,
    onLocate,
    onZoomIn,
    onZoomOut,
}: MapControlsProps) {
    return (
        <View
            pointerEvents="box-none"
            style={{
                position: "absolute",
                right: 12,
                top: 12,
                gap: 8,
            }}
        >
            <View className="overflow-hidden rounded-xl border border-line-strong">
                <ControlButton
                    label="내 위치로 이동"
                    icon="crosshair"
                    onPress={onLocate}
                    disabled={!ready || locating}
                    loading={locating}
                />
            </View>

            <View className="overflow-hidden rounded-xl border border-line-strong">
                <ControlButton
                    label="지도 확대"
                    icon="plus"
                    onPress={onZoomIn}
                    disabled={!ready}
                />

                <View
                    style={{
                        height: 1,
                        backgroundColor: colors["line-strong"],
                    }}
                />

                <ControlButton
                    label="지도 축소"
                    icon="minus"
                    onPress={onZoomOut}
                    disabled={!ready}
                />
            </View>
        </View>
    );
}