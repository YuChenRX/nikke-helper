"""把已解包的 SerializedFile 原样装进单个未压缩 UnityFS 块。

外层结构（header version 8，flags 0x40 = 块表与目录紧跟包头）：
    16B 未压缩数据哈希 + 块数/块表 + 目录数/目录项
块表补齐到 16 字节对齐后紧接数据，因此序列化字节必须落在从包头开始的
一段连续私有槽位里。
"""

import struct

HEADER = 64


def _head(size: int, info_len: int) -> bytes:
    return (
        b"UnityFS\0"
        + struct.pack(">I", 8)
        + b"5.x.x\0"
        + b"2021.3.56f2\0"
        + struct.pack(">qIII", size, info_len, info_len, 0x40)
    ).ljust(HEADER, b"\0")


def build(raw: bytes, cab: str, size: int) -> tuple[bytes, int]:
    info = (
        bytes(16)
        + struct.pack(">I", 1)
        + struct.pack(">IIH", len(raw), len(raw), 0)
        + struct.pack(">I", 1)
        + struct.pack(">qqI", 0, len(raw), 4)
        + cab.encode()
        + b"\0"
    )
    start = HEADER + len(info)
    start += (-start) % 16
    info = info.ljust(start - HEADER, b"\0")
    blob = _head(size, len(info)) + info + raw
    assert len(blob) <= size, (len(blob), size)
    return blob.ljust(size, b"\0"), start
