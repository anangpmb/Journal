import { createMMKV } from 'react-native-mmkv'

export const keys = {
    OBJ_PROFILE: 'obj_profile',
    LIST_FAV_ARTICLE: 'list_fav_article',
}

export const storage = createMMKV()
