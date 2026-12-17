"""用指定 LZMA 属性重排大招包，供固定槽容量只剩几字节的场景。

`work.research.build_c223_hd_joint` 固定使用 UnityPy 默认的 lc3/lp0/pb2。
对已经外置纹理与网格、只剩序列化元数据的包，换一组属性通常能再省几十到几百
字节，从而把修复后的层级塞回原槽位。压缩参数只影响外层帧大小，不改对象内容。
"""

from __future__ import annotations

import os
import runpy
import sys

from UnityPy.helpers import CompressionHelper
from tools import lzma_profiles


def main():
    profile = os.environ.get("BURST_LZMA_PROFILE", "float4")
    CompressionHelper.compress_lzma = lambda data, write_decompressed_size=False: lzma_profiles.compress(bytes(data), profile)
    def _decompress(data, read_decompressed_size=False):
        return CompressionHelper.decompress_lzma(data, read_decompressed_size)
    CompressionHelper.DECOMPRESSION_MAP = dict(CompressionHelper.DECOMPRESSION_MAP)
    CompressionHelper.COMPRESSION_MAP = dict(CompressionHelper.COMPRESSION_MAP)
    from UnityPy.enums.BundleFile import CompressionFlags
    CompressionHelper.COMPRESSION_MAP[CompressionFlags.LZMA] = CompressionHelper.compress_lzma
    print("LZMA profile", profile, flush=True)
    sys.argv = ["build_c223_hd_joint"]
    runpy.run_module("work.research.build_c223_hd_joint", run_name="__main__")


if __name__ == "__main__":
    main()
