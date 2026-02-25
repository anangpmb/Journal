import PrimaryButton from "@/utils/components/primary_button";
import { Text, View } from "react-native";

interface PermissionModalProps {
    title: string,
    description: string,
    onClick: () => void
}
const PermissionModal: React.FC<PermissionModalProps> = ({
    title,
    description,
    onClick
}) => {
    return (
        <View style={{ width: '80%', height: 300 }}>
            <Text>{title}</Text>
            <Text>{description}</Text>
            <PrimaryButton title="Dismiss" onPress={onClick}/>
        </View>
    )
}

export default PermissionModal;