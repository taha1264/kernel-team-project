export const getCurrentPicture = (info) => {
    const current = info?.currentPictureAddress
    if (!current) return null

    if (Array.isArray(info?.userPicture)) {
        const exists = info.userPicture.some((p) => p?.puctureAddress === current)
        if (!exists) return null
    }

    return current
}