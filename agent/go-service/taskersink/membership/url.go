package membership

import "fmt"

func SponsorURL(status *MembershipStatus) string {
	return fmt.Sprintf(
		"https://doropay.top?cpu=%s&uuid=%s&bios=%s&board=%s&disk=%s&guid=%s",
		status.DeviceCode.CPUHash,
		status.DeviceCode.UUIDHash,
		status.DeviceCode.BIOSHash,
		status.DeviceCode.BoardHash,
		status.DeviceCode.DiskHash,
		status.DeviceCode.GUIDHash,
	)
}

func formatSponsorLink(goos, rawURL string) string {
	// Android 日志会把裸链接中的设备码拆成电话号码，显式指定整条链接的目标。
	if goos == "android" {
		return "[DoroPay](" + rawURL + ")"
	}
	return rawURL
}
