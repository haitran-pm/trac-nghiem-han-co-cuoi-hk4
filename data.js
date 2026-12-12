const QUESTIONS = [
  {
    "id": "1",
    "number": 1,
    "han": "巷 中 有 屋。",
    "word": "中",
    "options": [
      "Phó từ",
      "Phương vị từ",
      "Giới từ",
      "Liên từ"
    ],
    "answer": 1,
    "explanation": "PVT chỉ vị trí, Vì phía trước là DT.",
    "page": 1,
    "hanViet": "hạng trung hữu ốc",
    "meaning": "Trong"
  },
  {
    "id": "2",
    "number": 2,
    "han": "四 面 短牆。",
    "word": "四",
    "options": [
      "Số từ",
      "Trợ từ",
      "Phó từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "ST chỉ số đếm, Vì phía sau luôn là DT.",
    "page": 1,
    "hanViet": "Tứ diện đoản tường",
    "meaning": "4"
  },
  {
    "id": "3",
    "number": 3,
    "han": "夫 死 從 子 。",
    "word": "從",
    "options": [
      "Liên từ",
      "Phó từ",
      "Động từ",
      "Trợ từ"
    ],
    "answer": 2,
    "explanation": "ĐgT biểu thị động tác, Vì phía sau không có Động từ khác.",
    "page": 1,
    "hanViet": "Phu tử tòng tử",
    "meaning": "Theo"
  },
  {
    "id": "4",
    "number": 4,
    "han": "客 堂 在 前 。",
    "word": "在",
    "options": [
      "Động từ",
      "Trợ từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 0,
    "explanation": "ĐgT biểu thị động tác, Vì phía sau không có Động từ khác.",
    "page": 1,
    "hanViet": "Khách đường tại tiền",
    "meaning": "Ở"
  },
  {
    "id": "5",
    "number": 5,
    "han": "我 父 與 客 閒 眺 。",
    "word": "與",
    "options": [
      "Trợ từ",
      "Phó từ",
      "Giới từ",
      "Liên từ"
    ],
    "answer": 2,
    "explanation": "GT, Giữa nó và Động từ phía sau có Danh từ xen vào.",
    "page": 2,
    "hanViet": "ngã phụ dữ khách nhàn thiếu",
    "meaning": "Với, cùng với"
  },
  {
    "id": "6",
    "number": 6,
    "han": "默 者 不 為 煩 惱 所 擾 。",
    "word": "為",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Phó từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Vì phía sau nó là Động từ .",
    "page": 2,
    "hanViet": "Mặc giả bất vi phiền não sở nhiễu",
    "meaning": "Bị"
  },
  {
    "id": "7",
    "number": 7,
    "han": "書齋在旁 。",
    "word": "旁",
    "options": [
      "Giới từ",
      "Phương vị từ",
      "Liên từ",
      "Phó từ"
    ],
    "answer": 1,
    "explanation": "PVT, Vì đứng cuối câu chỉ vị trí.",
    "page": 2,
    "hanViet": "",
    "meaning": "Bên cạnh"
  },
  {
    "id": "8",
    "number": 8,
    "han": "我從 去年 辭 帝京。",
    "word": "從",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Giới từ",
      "Phó từ"
    ],
    "answer": 2,
    "explanation": "GT, Giữa nó và Động từ phía sau có Danh từ xen vào.",
    "page": 2,
    "hanViet": "Ngã tòng khứ niên từ đế kinh",
    "meaning": "Từ"
  },
  {
    "id": "9",
    "number": 9,
    "han": "安 生 王 柳 之 子 也。",
    "word": "之",
    "options": [
      "Phó từ",
      "Giới từ",
      "Liên từ",
      "Trợ từ kết cấu"
    ],
    "answer": 3,
    "explanation": "Trợ từ kết cấu (TKC), Vì phía sau luôn là Danh từ.",
    "page": 2,
    "hanViet": "An Sinh Vương Liễu chi tử dã",
    "meaning": "Của"
  },
  {
    "id": "10",
    "number": 10,
    "han": "齒 在 內 ，其 色白。",
    "word": "內",
    "options": [
      "Phương vị từ",
      "Liên từ",
      "Phó từ",
      "Giới từ"
    ],
    "answer": 0,
    "explanation": "PVT, Vì đứng cuối câu chỉ vị trí.",
    "page": 3,
    "hanViet": "Xỉ tại nội, kỳ sắc bạch",
    "meaning": "Trong, bên trong"
  },
  {
    "id": "11",
    "number": 11,
    "han": "座 上 客 ，遠 方 來。",
    "word": "上",
    "options": [
      "Giới từ",
      "Phương vị từ",
      "Phó từ",
      "Liên từ"
    ],
    "answer": 1,
    "explanation": "PVT chỉ vị trí, phiá sau luôn là Danh từ.",
    "page": 3,
    "hanViet": "Tọa thượng khách viễn phương lai",
    "meaning": "Trên, phía trên"
  },
  {
    "id": "12",
    "number": 12,
    "han": "角 與 皮 。",
    "word": "與",
    "options": [
      "Trợ từ",
      "Phó từ",
      "Giới từ",
      "Liên từ"
    ],
    "answer": 3,
    "explanation": "LT, Vì đứng giữa nối 2 từ đồng từ loại ( nối 2 DT).",
    "page": 3,
    "hanViet": "giác dữ bì",
    "meaning": "Và"
  },
  {
    "id": "13",
    "number": 13,
    "han": "離 俗 從 道 也 。",
    "word": "從",
    "options": [
      "Giới từ",
      "Trợ từ",
      "Liên từ",
      "Động từ"
    ],
    "answer": 3,
    "explanation": "ĐgT biểu thị động tác, Vì phía sau không có Động từ khác.",
    "page": 3,
    "hanViet": "ly tục tùng đạo dã",
    "meaning": "Theo"
  },
  {
    "id": "14",
    "number": 14,
    "han": "前 有 青 山，旁 有 流 水。",
    "word": "前",
    "options": [
      "Giới từ",
      "Phó từ",
      "Liên từ",
      "Phương vị từ"
    ],
    "answer": 1,
    "explanation": "PT, Vì phía sau là Động từ.",
    "page": 4,
    "hanViet": "tiền hữu thanh sơn, bàng hữu lưu thủy",
    "meaning": "Trước, phía trước"
  },
  {
    "id": "15",
    "number": 15,
    "han": "前 有 青 山，旁 有 流 水。",
    "word": "旁",
    "options": [
      "Giới từ",
      "Phó từ",
      "Liên từ",
      "Phương vị từ"
    ],
    "answer": 1,
    "explanation": "PT, Vì phía sau là Động từ.",
    "page": 4,
    "hanViet": "tiền hữu thanh sơn, bàng hữu lưu thủy",
    "meaning": "Bên cạnh"
  },
  {
    "id": "16",
    "number": 16,
    "han": "北 風 起，大 雪 飛。",
    "word": "北",
    "options": [
      "Giới từ",
      "Phương vị từ",
      "Liên từ",
      "Phó từ"
    ],
    "answer": 1,
    "explanation": "PVT chỉ phương hướng, phiá sau luôn là Danh từ.",
    "page": 4,
    "hanViet": "Bắc phong khởi, đại tuyết phi",
    "meaning": "Bắc, phía bắc"
  },
  {
    "id": "17",
    "number": 17,
    "han": "登 樓 遠 望 ，一 片 白 色。",
    "word": "遠",
    "options": [
      "Trợ từ",
      "Phó từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "PT, Vì phía sau là Động từ.",
    "page": 4,
    "hanViet": "đăng lâu viễn vọng, nhất phiến bạch sắc",
    "meaning": ""
  },
  {
    "id": "18",
    "number": 18,
    "han": "重 興 間, 兩 退 元 兵。",
    "word": "兩",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Giới từ",
      "Phó từ"
    ],
    "answer": 3,
    "explanation": "PT, Vì phía sau là Động từ.",
    "page": 5,
    "hanViet": "Trùng hưng gian, lưỡng thoái Nguyên binh",
    "meaning": "2, 2 lần"
  },
  {
    "id": "19",
    "number": 19,
    "han": "日為 雲 所 蔽 。",
    "word": "為",
    "options": [
      "Liên từ",
      "Giới từ",
      "Trợ từ",
      "Phó từ"
    ],
    "answer": 1,
    "explanation": "GT, Vì phía sau là Động từ .",
    "page": 5,
    "hanViet": "Nhật vị vân sở tế",
    "meaning": "Bị"
  },
  {
    "id": "20",
    "number": 20,
    "han": "日為 雲 所 蔽 。",
    "word": "所",
    "options": [
      "Liên từ",
      "Giới từ",
      "Trợ từ",
      "Phó từ"
    ],
    "answer": 2,
    "explanation": "TRT, Vì liền kề phía sau là Động từ .",
    "page": 5,
    "hanViet": "Nhật vị vân sở tế",
    "meaning": "Vô nghĩa"
  },
  {
    "id": "21",
    "number": 21,
    "han": "脣在 外 ，其 色 赤。",
    "word": "在",
    "options": [
      "Động từ",
      "Trợ từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 0,
    "explanation": "ĐgT, Vì phía sau không có Động từ.",
    "page": 5,
    "hanViet": "Thần tại ngoại, kỳ sắc xích",
    "meaning": "Ở"
  },
  {
    "id": "22",
    "number": 22,
    "han": "脣在 外 ，其 色 赤。",
    "word": "外",
    "options": [
      "Động từ",
      "Phương vị từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "PVT, Vì đứng cuối câu chỉ vị trí.",
    "page": 6,
    "hanViet": "Thần tại ngoại, kỳ sắc xích",
    "meaning": "Ngoài, bên ngoài"
  },
  {
    "id": "23",
    "number": 23,
    "han": "脣在外，其 色 赤。",
    "word": "其",
    "options": [
      "Đại từ",
      "Giới từ",
      "Trợ từ",
      "Phó từ"
    ],
    "answer": 0,
    "explanation": "ĐT, Vì thay thế chữ 脣/ thần/, phía sau luôn là DT.",
    "page": 6,
    "hanViet": "Thần tại ngoại, kỳ sắc xích",
    "meaning": "Nó, của nó"
  },
  {
    "id": "24",
    "number": 24,
    "han": "齒 在 內，其色白。",
    "word": "在",
    "options": [
      "Liên từ",
      "Động từ",
      "Giới từ",
      "Trợ từ"
    ],
    "answer": 1,
    "explanation": "ĐgT, Vì phía sau không có Động từ.",
    "page": 6,
    "hanViet": "Xỉ tại nội, kỳ sắc bạch",
    "meaning": "Ở"
  },
  {
    "id": "25",
    "number": 25,
    "han": "此 房 子 向 東。",
    "word": "向",
    "options": [
      "Động từ",
      "Giới từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 6,
    "hanViet": "Thử phòng tử hướng Đông",
    "meaning": "Hướng"
  },
  {
    "id": "26",
    "number": 26,
    "han": "齒在內，其 色 白。",
    "word": "其",
    "options": [
      "Trợ từ",
      "Giới từ",
      "Đại từ",
      "Phó từ"
    ],
    "answer": 2,
    "explanation": "ĐT, Vì thay thế chữ 齒/ xỉ/, phía sau luôn là DT.",
    "page": 7,
    "hanViet": "Xỉ tại nội, kỳ sắc bạch",
    "meaning": "Nó, của nó"
  },
  {
    "id": "27",
    "number": 27,
    "han": "飲食從 口 入 。",
    "word": "從",
    "options": [
      "Phó từ",
      "Giới từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 1,
    "explanation": "GT, Giữa nó và Động từ phía sau có Danh từ xen vào.",
    "page": 7,
    "hanViet": "Ẩm thực tùng khẩu nhập",
    "meaning": "Từ"
  },
  {
    "id": "28",
    "number": 28,
    "han": "臥 室 在 後 。",
    "word": "在",
    "options": [
      "Động từ",
      "Giới từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "ĐgT, Vì phía sau là Động từ.",
    "page": 7,
    "hanViet": "Ngọa thất tại bàng",
    "meaning": "Ở"
  },
  {
    "id": "29",
    "number": 29,
    "han": "臥 室 在 後 。",
    "word": "後",
    "options": [
      "Động từ",
      "Giới từ",
      "Phương vị từ",
      "Liên từ"
    ],
    "answer": 2,
    "explanation": "PVT, đứng cuối câu chỉ vị trí.",
    "page": 7,
    "hanViet": "Ngọa thất tại hậu",
    "meaning": "Sau, phía"
  },
  {
    "id": "30",
    "number": 30,
    "han": "從 無 到 有 。",
    "word": "從",
    "options": [
      "Giới từ",
      "Phó từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "GT, phía sau luôn là Động từ",
    "page": 8,
    "hanViet": "tùng vô đáo hữu",
    "meaning": "Từ"
  },
  {
    "id": "31",
    "number": 31,
    "han": "從 少 到 多 。",
    "word": "從",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Phó từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, phía sau luôn là Động từ",
    "page": 8,
    "hanViet": "tùng thiểu đáo đa",
    "meaning": "Từ"
  },
  {
    "id": "32",
    "number": 32,
    "han": "從 上 海 到 北 京 。",
    "word": "從",
    "options": [
      "Trợ từ",
      "Giới từ",
      "Phó từ",
      "Liên từ"
    ],
    "answer": 1,
    "explanation": "GT, Giữa nó và Động từ phía sau có Danh từ xen vào.",
    "page": 8,
    "hanViet": "tùng Thượng Hải đáo Bắc Kinh",
    "meaning": "Từ"
  },
  {
    "id": "33",
    "number": 33,
    "han": "力 不 從 心 。",
    "word": "從",
    "options": [
      "Động từ",
      "Liên từ",
      "Giới từ",
      "Trợ từ"
    ],
    "answer": 0,
    "explanation": "ĐgT, Vì phía sau không có Động từ.",
    "page": 8,
    "hanViet": "lực bất tòng tâm",
    "meaning": "Theo"
  },
  {
    "id": "34",
    "number": 34,
    "han": "書 齋 在 旁。",
    "word": "在",
    "options": [
      "Liên từ",
      "Động từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "ĐgT, Vì phía sau không có Động từ.",
    "page": 8,
    "hanViet": "thư trai tại bàng",
    "meaning": "Ở"
  },
  {
    "id": "35",
    "number": 35,
    "han": "書 齋 在 旁。",
    "word": "旁",
    "options": [
      "Liên từ",
      "Phương vị từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "PVT, Vì đứng cuối câu chỉ vị trí.",
    "page": 9,
    "hanViet": "thư trai tại bàng",
    "meaning": "Bên cạnh"
  },
  {
    "id": "36",
    "number": 36,
    "han": "人 在 燭 旁，壁 上 有 影。",
    "word": "在",
    "options": [
      "Liên từ",
      "Động từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "ĐgT, Vì phía sau không có Động từ.",
    "page": 9,
    "hanViet": "nhân tại chúc bàng, bích thượng hữu ảnh",
    "meaning": "Ở"
  },
  {
    "id": "37",
    "number": 37,
    "han": "人 在 燭 旁，壁 上 有 影。",
    "word": "上",
    "options": [
      "Liên từ",
      "Phương vị từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "PVT chỉ vị trí, Vì phía trước là Danh từ.",
    "page": 9,
    "hanViet": "nhân tại chúc bàng, bích thượng hữu ảnh",
    "meaning": "Trên, phía trên"
  },
  {
    "id": "38",
    "number": 38,
    "han": "不 能 聽 者 為 聾 。",
    "word": "為",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Giới từ",
      "Động từ"
    ],
    "answer": 3,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 9,
    "hanViet": "bất năng thính giả vi lung",
    "meaning": "Là"
  },
  {
    "id": "39",
    "number": 39,
    "han": "王 乃 與 妹 貳 起 兵 攻 之。",
    "word": "與",
    "options": [
      "Phó từ",
      "Liên từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Giữa nó và Động từ phía sau có Danh từ xen vào.",
    "page": 10,
    "hanViet": "Vương nãi dữ muội nhị khởi binh công chi",
    "meaning": "Với, cùng với"
  },
  {
    "id": "40",
    "number": 40,
    "han": "王 乃 與 妹 貳 起 兵 攻 之。",
    "word": "之",
    "options": [
      "Phó từ",
      "Liên từ",
      "Đại từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "ĐT, Vì phía sau không có thành phần khác",
    "page": 10,
    "hanViet": "Vương nãi dữ muội nhị khởi binh công chi",
    "meaning": "Tô Định"
  },
  {
    "id": "41",
    "number": 41,
    "han": "安 生 王 與 太 宗 有 隙。",
    "word": "與",
    "options": [
      "Phó từ",
      "Giới từ",
      "Liên từ",
      "Trợ từ"
    ],
    "answer": 1,
    "explanation": "GT, Giữa nó và Động từ phía sau có Danh từ xen vào.",
    "page": 10,
    "hanViet": "An Sinh Vương dữ Thái Tông hữu khích",
    "meaning": "Với, cùng với"
  },
  {
    "id": "42",
    "number": 42,
    "han": "安 生 王 柳 之 子 也。",
    "word": "之",
    "options": [
      "Trợ từ",
      "Trợ từ kết cấu",
      "Giới từ",
      "Phó từ"
    ],
    "answer": 1,
    "explanation": "TKC, Vì phía sau luôn là Danh từ.",
    "page": 10,
    "hanViet": "An Sinh Vương Liễu chi tử dã",
    "meaning": "Của"
  },
  {
    "id": "43",
    "number": 43,
    "han": "安 生 王 柳 之 子 也 。",
    "word": "也",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Giới từ",
      "Phó từ"
    ],
    "answer": 0,
    "explanation": "TRT, đứng cuối câu biểu thị khẳng định.",
    "page": 11,
    "hanViet": "An Sinh Vương Liễu chi tử dã",
    "meaning": "Vô nghĩa"
  },
  {
    "id": "44",
    "number": 44,
    "han": "汝 不 能 為 我 得 天 下, 吾 不瞑目。",
    "word": "汝",
    "options": [
      "Phó từ",
      "Trợ từ",
      "Đại từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "ĐT, Nhân xưng ngôi thứ 2 số ít, chỉ người đối diện.",
    "page": 11,
    "hanViet": "Nhữ bất năng vi ngã đắc thiên hạ, ngô bất minh mục",
    "meaning": "Con"
  },
  {
    "id": "45",
    "number": 45,
    "han": "汝 不 能 為 我 得 天 下吾 不 瞑 目。",
    "word": "能",
    "options": [
      "Trợ Động từ",
      "Liên từ",
      "Giới từ",
      "Trợ từ"
    ],
    "answer": 0,
    "explanation": "TĐT biểu thị khả năng, phía sau là Động từ",
    "page": 11,
    "hanViet": "Nhữ bất năng vi ngã đắc thiên hạ, ngô bất minh mục",
    "meaning": "Có thể"
  },
  {
    "id": "46",
    "number": 46,
    "han": "汝 不 能 為 我 得 天 下 吾不 瞑 目。",
    "word": "我",
    "options": [
      "Phó từ",
      "Giới từ",
      "Trợ từ",
      "Đại từ"
    ],
    "answer": 3,
    "explanation": "ĐT, Nhân xưng ngôi thứ nhất số ít, chỉ tự thân.",
    "page": 11,
    "hanViet": "Nhữ bất năng vi ngã đắc thiên hạ, ngô bất minh mục",
    "meaning": "Ta, tôi"
  },
  {
    "id": "47",
    "number": 47,
    "han": "汝 不 能 為 我 得 天 下 吾 不 瞑 目。",
    "word": "吾",
    "options": [
      "Phó từ",
      "Giới từ",
      "Trợ từ",
      "Đại từ"
    ],
    "answer": 3,
    "explanation": "ĐT, Nhân xưng ngôi thứ nhất số ít, chỉ tự thân.",
    "page": 12,
    "hanViet": "Nhữ bất năng vi ngã đắc thiên hạ, ngô bất minh mục",
    "meaning": "Ta, tôi"
  },
  {
    "id": "48",
    "number": 48,
    "han": "汝 不 能 為 我 得 天 下 吾 不 瞑 目。",
    "word": "不",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Phó từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "PT, Vì phía sau là Động từ",
    "page": 12,
    "hanViet": "Nhữ bất năng vi ngã đắc thiên hạ, ngô bất minh mục",
    "meaning": "Không, chẳng"
  },
  {
    "id": "49",
    "number": 49,
    "han": "一 童 子 在 後 。",
    "word": "在",
    "options": [
      "Trợ từ",
      "Động từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "ĐgT, Vì phía sau không có Động từ.",
    "page": 12,
    "hanViet": "Nhất đồng tử tại hậu",
    "meaning": "Ở"
  },
  {
    "id": "50",
    "number": 50,
    "han": "一 童 子 在 後 。",
    "word": "後",
    "options": [
      "Trợ từ",
      "Động từ",
      "Phương vị từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "PVT, Vì đứng cuối câu chỉ vị trí.",
    "page": 12,
    "hanViet": "Nhất đồng tử tại hậu",
    "meaning": "Sau,"
  },
  {
    "id": "51",
    "number": 51,
    "han": "王 深 念 之。",
    "word": "深",
    "options": [
      "Giới từ",
      "Trợ từ",
      "Phó từ",
      "Đại từ"
    ],
    "answer": 2,
    "explanation": "PT, Vì phía sau là Động từ.",
    "page": 13,
    "hanViet": "Vương thâm niệm chi",
    "meaning": "Sâu,"
  },
  {
    "id": "52",
    "number": 52,
    "han": "王 深 念 之 。",
    "word": "之",
    "options": [
      "Giới từ",
      "Trợ từ",
      "Phó từ",
      "Đại từ"
    ],
    "answer": 3,
    "explanation": "ĐT, Vì phía sau không có thành phần khác.",
    "page": 13,
    "hanViet": "Vương thâm niệm chi",
    "meaning": "Điều ấy"
  },
  {
    "id": "53",
    "number": 53,
    "han": "一 片 白 色。",
    "word": "一",
    "options": [
      "Trợ từ",
      "Số từ",
      "Phó từ",
      "Liên từ"
    ],
    "answer": 1,
    "explanation": "ST chỉ số đếm, Vì phía sau luôn là Danh từ .",
    "page": 13,
    "hanViet": "Nhất phiến bạch sắc",
    "meaning": "1"
  },
  {
    "id": "54",
    "number": 54,
    "han": "及 卒, 立 廟 祀 之 。",
    "word": "之",
    "options": [
      "Đại từ",
      "Giới từ",
      "Trợ từ",
      "Phó từ"
    ],
    "answer": 0,
    "explanation": "ĐT, Vì phía sau không có thành phần khác.",
    "page": 13,
    "hanViet": "Cập tốt, lập miếu tự chi",
    "meaning": ""
  },
  {
    "id": "55",
    "number": 55,
    "han": "材 與 不材 。",
    "word": "與",
    "options": [
      "Phó từ",
      "Liên từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "LT, Vì đứng giữa nối 2 từ đồng từ loại ( nối 2 DT).",
    "page": 13,
    "hanViet": "Tài dữ bất tài",
    "meaning": "Và"
  },
  {
    "id": "56",
    "number": 56,
    "han": "臥 室 在 後 。",
    "word": "後",
    "options": [
      "Giới từ",
      "Phó từ",
      "Phương vị từ",
      "Liên từ"
    ],
    "answer": 2,
    "explanation": "PVT, Vì đứng cuối câu biểu thị vị trí.",
    "page": 14,
    "hanViet": "Ngọa thất tại hậu",
    "meaning": "Sau, phía"
  },
  {
    "id": "57",
    "number": 57,
    "han": "手 足 承 腦 之 命令 以 行動 。",
    "word": "以",
    "options": [
      "Giới từ",
      "Phó từ",
      "Liên từ",
      "Trợ từ"
    ],
    "answer": 2,
    "explanation": "LT, Vì liền kề phía sau là Động từ",
    "page": 14,
    "hanViet": "Thủ túc thừa não chi mệnh lệnh dĩ hành động",
    "meaning": "Để"
  },
  {
    "id": "58",
    "number": 58,
    "han": "我 房 子向 西 開 門。",
    "word": "向",
    "options": [
      "Giới từ",
      "Phó từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "GT, Vì giữa nó và Động từ phía sau có Phương vị từ xen vào.",
    "page": 14,
    "hanViet": "Ngã phòng tử hướng Tây khai môn",
    "meaning": "Hướng, về hướng"
  },
  {
    "id": "59",
    "number": 59,
    "han": "不 能 言 者 為 啞 。",
    "word": "為",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Giới từ",
      "Động từ"
    ],
    "answer": 3,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 15,
    "hanViet": "Bất năng ngôn giả vi á",
    "meaning": "Là"
  },
  {
    "id": "60",
    "number": 60,
    "han": "何 不 試 之 以 足 。",
    "word": "以",
    "options": [
      "Giới từ",
      "Trợ từ",
      "Phó từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "GT, Vì phía trước là Động từ.",
    "page": 15,
    "hanViet": "Hà bất thí chi dĩ túc: Sao không dùng chân để thử (giày)?",
    "meaning": "Bằng"
  },
  {
    "id": "61",
    "number": 61,
    "han": "未 嫁 從 父。",
    "word": "從",
    "options": [
      "Liên từ",
      "Trợ từ",
      "Động từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 15,
    "hanViet": "Vị giá tòng phụ -> Chưa lấy chồng (chưa xuất giá) thì theo cha",
    "meaning": "Theo"
  },
  {
    "id": "62",
    "number": 62,
    "han": "子 為 我 問 孟 子。",
    "word": "我",
    "options": [
      "Trợ từ",
      "Đại từ",
      "Giới từ",
      "Phó từ"
    ],
    "answer": 1,
    "explanation": "ĐT, Vì là nhân xưng ngôi thứ nhất số ít, chỉ tự thân.",
    "page": 15,
    "hanViet": "Tử vị ngã vấn Mạnh Tử",
    "meaning": "Ta"
  },
  {
    "id": "63",
    "number": 63,
    "han": "子 為 我 問 孟 子。",
    "word": "為",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Giới từ",
      "Phó từ"
    ],
    "answer": 2,
    "explanation": "GT, Vì giữa nó và Động từ phía sau có Đại từ xen vào.",
    "page": 15,
    "hanViet": "Tử vị ngã vấn Mạnh Tử",
    "meaning": "Vì, cho"
  },
  {
    "id": "64",
    "number": 64,
    "han": "你 向 北 ，我 向 南 。",
    "word": "向",
    "options": [
      "Liên từ",
      "Giới từ",
      "Động từ",
      "Trợ từ"
    ],
    "answer": 2,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 16,
    "hanViet": "nễ hướng bắc, ngã hướng nam",
    "meaning": "Hướng"
  },
  {
    "id": "65",
    "number": 65,
    "han": "你 向 北，我 向 南 。",
    "word": "南",
    "options": [
      "Liên từ",
      "Giới từ",
      "Động từ",
      "Phương vị từ"
    ],
    "answer": 3,
    "explanation": "PVT, Vì đứng cuối câu chỉ phương hướng.",
    "page": 16,
    "hanViet": "nễ hướng bắc, ngã hướng nam",
    "meaning": "Nam, phía nam"
  },
  {
    "id": "66",
    "number": 66,
    "han": "其 性 皆 耐 寒，與 他 樹不 同。",
    "word": "皆",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Phó từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "PT, Vì phía sau là Động từ.",
    "page": 16,
    "hanViet": "Kỳ tính giai nại hàn, dữ tha thụ bất đồng -> Tính chất của chúng đều chịu được giá lạnh, không giống với các loài cây khác",
    "meaning": "Đều"
  },
  {
    "id": "67",
    "number": 67,
    "han": "其 性 皆 耐 寒，與 他 樹 不 同 。",
    "word": "與",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Phó từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Vì giữa nó và Tính từ phía sau có Danh từ xen vào.",
    "page": 17,
    "hanViet": "Kỳ tính giai nại hàn, dữ tha thụ bất đồng -> Tính chất của chúng đều chịu được giá lạnh, không giống với các loài cây khác",
    "meaning": "Với, cùng với"
  },
  {
    "id": "68",
    "number": 68,
    "han": "殺 人 以 刀 。",
    "word": "以",
    "options": [
      "Liên từ",
      "Trợ từ",
      "Giới từ",
      "Phó từ"
    ],
    "answer": 2,
    "explanation": "GT, Vì phía trước là Động từ.",
    "page": 17,
    "hanViet": "Sát nhân dĩ đao",
    "meaning": "Bằng"
  },
  {
    "id": "69",
    "number": 69,
    "han": "山 與 水 。",
    "word": "與",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Giới từ",
      "Phó từ"
    ],
    "answer": 1,
    "explanation": "LT, Vì đứng giữa nối 2 đồng từ loại ( nối 2 DT).",
    "page": 17,
    "hanViet": "sơn dữ thủy",
    "meaning": "Và"
  },
  {
    "id": "70",
    "number": 70,
    "han": "富 與 貴 。",
    "word": "與",
    "options": [
      "Phó từ",
      "Liên từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "LT, Vì đứng giữa nối 2 từ đồng từ loại ( nối 2 TT).",
    "page": 17,
    "hanViet": "phú dữ quý",
    "meaning": "Và"
  },
  {
    "id": "71",
    "number": 71,
    "han": "他 在 家 ，我 不 在 家 。",
    "word": "在",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Giới từ",
      "Động từ"
    ],
    "answer": 3,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 17,
    "hanViet": "tha tại gia, ngã bất tại gia",
    "meaning": "Ở"
  },
  {
    "id": "72",
    "number": 72,
    "han": "他 在 家 ，我 不 在 家。",
    "word": "不",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Phó từ",
      "Động từ"
    ],
    "answer": 2,
    "explanation": "PT, Vì phía sau là Động từ.",
    "page": 18,
    "hanViet": "tha tại gia, ngã bất tại gia",
    "meaning": "Không, chẳng"
  },
  {
    "id": "73",
    "number": 73,
    "han": "他 在 家 中 學習 。",
    "word": "他",
    "options": [
      "Phó từ",
      "Đại từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 1,
    "explanation": "ĐT, Vì Nhân xưng ngôi thứ 3 số ít, chỉ người Thứ 3 hoặc người vắng mặt.",
    "page": 18,
    "hanViet": "tha tại gia, ngã bất tại gia",
    "meaning": "Nó,"
  },
  {
    "id": "74",
    "number": 74,
    "han": "他 在 家 中 學習 。",
    "word": "在",
    "options": [
      "Phó từ",
      "Trợ từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào.",
    "page": 18,
    "hanViet": "tha tại gia trung học tập",
    "meaning": "Ở"
  },
  {
    "id": "75",
    "number": 75,
    "han": "我等 在 佛 學 院 學 古 代 漢 語。",
    "word": "我等",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Đại từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "ĐT, Vì Nhân xưng ngôi thứ nhất số nhiều, chỉ tự thân.",
    "page": 19,
    "hanViet": "ngã đẳng tại Phật học viện học cổ đại Hán ngữ",
    "meaning": "Chúng tôi, chúng ta"
  },
  {
    "id": "76",
    "number": 76,
    "han": "我等 在 佛 學 院 學 古 代 漢 語。",
    "word": "在",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Phó từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào.",
    "page": 19,
    "hanViet": "ngã đẳng tại Phật học viện học cổ đại Hán ngữ",
    "meaning": "Ở"
  },
  {
    "id": "77",
    "number": 77,
    "han": "我 房 子 向 西。",
    "word": "我",
    "options": [
      "Động từ",
      "Giới từ",
      "Liên từ",
      "Đại từ"
    ],
    "answer": 3,
    "explanation": "ĐT, Vì Nhân xưng ngôi thứ nhất số ít, chỉ tự thân.",
    "page": 19,
    "hanViet": "Ngã phòng tử hướng Tây ((Hậu tố đi kèm tạo danh từ 房子: ngôi nhà)",
    "meaning": "Ta,"
  },
  {
    "id": "78",
    "number": 78,
    "han": "我 房 子 向 西 。",
    "word": "向",
    "options": [
      "Động từ",
      "Giới từ",
      "Liên từ",
      "Trợ từ"
    ],
    "answer": 0,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 20,
    "hanViet": "Ngã phòng tử hướng Tây ((Hậu tố đi kèm tạo danh từ 房子: ngôi nhà)",
    "meaning": "Hướng"
  },
  {
    "id": "79",
    "number": 79,
    "han": "我 房 子 向 西 。",
    "word": "西",
    "options": [
      "Động từ",
      "Phương vị từ",
      "Liên từ",
      "Trợ từ"
    ],
    "answer": 1,
    "explanation": "PVT, Vì đứng cuối câu chỉ phương hướng.",
    "page": 20,
    "hanViet": "Ngã phòng tử hướng Tây ((Hậu tố đi kèm tạo danh từ 房子: ngôi nhà)",
    "meaning": "Tây,"
  },
  {
    "id": "80",
    "number": 80,
    "han": "我 在 佛 學院 。",
    "word": "在",
    "options": [
      "Trợ từ",
      "Giới từ",
      "Động từ",
      "Liên từ"
    ],
    "answer": 2,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 20,
    "hanViet": "",
    "meaning": "Tại, ở"
  },
  {
    "id": "81",
    "number": 81,
    "han": "我 向 南 而 行 。",
    "word": "向",
    "options": [
      "Phó từ",
      "Liên từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Phương vị từ xen vào.",
    "page": 20,
    "hanViet": "Ngã hướng nam nhi hành",
    "meaning": "Hướng, về hướng"
  },
  {
    "id": "82",
    "number": 82,
    "han": "我 與 你 。",
    "word": "與",
    "options": [
      "Trợ từ",
      "Phó từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "LT, Vì Giữa nối 2 từ đồng từ loại ( nối 2 Đại từ).",
    "page": 20,
    "hanViet": "Ngã dữ nễ",
    "meaning": "Và"
  },
  {
    "id": "83",
    "number": 83,
    "han": "飯後出門，與 客 閒 眺 。",
    "word": "與",
    "options": [
      "Phó từ",
      "Trợ từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào.",
    "page": 21,
    "hanViet": "thực hậu xuất môn, dữ khách nhàn thiếu",
    "meaning": "Với, cùng với"
  },
  {
    "id": "84",
    "number": 84,
    "han": "渴 與 飢 。",
    "word": "與",
    "options": [
      "Phó từ",
      "Trợ từ",
      "Liên từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "LT, Vì Giữa nối 2 từ đồng từ loại ( nối 2 Tính từ).",
    "page": 21,
    "hanViet": "khát dữ cơ",
    "meaning": "Và"
  },
  {
    "id": "85",
    "number": 85,
    "han": "吾 人在 家 中 修 行 念 佛。",
    "word": "人",
    "options": [
      "Liên từ",
      "Trợ từ",
      "Đại từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "ĐT, Vì Nhân xưng ngôi thứ nhất số nhiều, chỉ tự thân.",
    "page": 21,
    "hanViet": "ngô nhân tại gia trung tu hành niệm Phật",
    "meaning": "Chúng tôi, chúng ta"
  },
  {
    "id": "86",
    "number": 86,
    "han": "吾 人 在 家 中 修 行 念 佛。",
    "word": "在",
    "options": [
      "Liên từ",
      "Trợ từ",
      "Phó từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào.",
    "page": 22,
    "hanViet": "ngô nhân tại gia trung tu hành niệm Phật",
    "meaning": "Ở"
  },
  {
    "id": "87",
    "number": 87,
    "han": "工業 與 農業 。",
    "word": "與",
    "options": [
      "Giới từ",
      "Trợ từ",
      "Liên từ",
      "Phó từ"
    ],
    "answer": 2,
    "explanation": "LT, Vì Giữa nối 2 từ đồng từ loại ( nối 2 Danh từ).",
    "page": 22,
    "hanViet": "công nghiệp dữ nông nghiệp",
    "meaning": "Và"
  },
  {
    "id": "88a",
    "number": 88,
    "han": "一 童 子 在 後 見 之。",
    "word": "在",
    "options": [
      "Trợ từ",
      "Giới từ",
      "Phó từ",
      "Liên từ"
    ],
    "answer": 1,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Phương vị từ xen vào.",
    "page": 22,
    "hanViet": "Nhất đồng tử tại hậu kiến chi",
    "meaning": "Ở"
  },
  {
    "id": "88b",
    "number": 88,
    "han": "以 佛 法 教 人。",
    "word": "以",
    "options": [
      "Phó từ",
      "Liên từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào.",
    "page": 23,
    "hanViet": "Dĩ Phật pháp giáo nhân",
    "meaning": "Lấy, dùng"
  },
  {
    "id": "89",
    "number": 89,
    "han": "客 堂 在 前。",
    "word": "在",
    "options": [
      "Phó từ",
      "Liên từ",
      "Động từ",
      "Phương vị từ"
    ],
    "answer": 2,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 23,
    "hanViet": "Khách đường tại tiền",
    "meaning": "Ở"
  },
  {
    "id": "90",
    "number": 90,
    "han": "客 堂 在 前 。",
    "word": "前",
    "options": [
      "Phó từ",
      "Liên từ",
      "Giới từ",
      "Phương vị từ"
    ],
    "answer": 3,
    "explanation": "PVT, Vì đứng cuối câu chỉ vị trí.",
    "page": 23,
    "hanViet": "Khách đường tại tiền",
    "meaning": "Trước, phía"
  },
  {
    "id": "91",
    "number": 91,
    "han": "吾 人 在 家 中 孝 父 母。",
    "word": "在",
    "options": [
      "Liên từ",
      "Phó từ",
      "Giới từ",
      "Trợ từ"
    ],
    "answer": 2,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào.",
    "page": 23,
    "hanViet": "Ngô nhân tại gia trung hiếu phụ mẫu",
    "meaning": "Ở"
  },
  {
    "id": "92",
    "number": 92,
    "han": "民 為 貴,君 為 輕。",
    "word": "為",
    "options": [
      "Động từ",
      "Giới từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 24,
    "hanViet": "Dân vi quý, quân vi khinh",
    "meaning": "Là, làm"
  },
  {
    "id": "93",
    "number": 93,
    "han": "耳 為 聽官 , 目為 視 官 。",
    "word": "為",
    "options": [
      "Liên từ",
      "Giới từ",
      "Động từ",
      "Trợ từ"
    ],
    "answer": 2,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 24,
    "hanViet": "Nhĩ vi thính quan, mục vi thị quan",
    "meaning": "Là"
  },
  {
    "id": "94",
    "number": 94,
    "han": "鼻為 嗅官 , 舌為 味 官 。",
    "word": "為",
    "options": [
      "Trợ từ",
      "Giới từ",
      "Động từ",
      "Liên từ"
    ],
    "answer": 2,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 24,
    "hanViet": "Tị vi khứu quan, thiệt vi vị quan",
    "meaning": "Là"
  },
  {
    "id": "95",
    "number": 95,
    "han": "舌為 味 官 。",
    "word": "為",
    "options": [
      "Liên từ",
      "Giới từ",
      "Trợ từ",
      "Động từ"
    ],
    "answer": 3,
    "explanation": "ĐgT, Vì phía sau không có Động từ khác.",
    "page": 24,
    "hanViet": "thiệt vi vị quan",
    "meaning": "Là"
  },
  {
    "id": "96",
    "number": 96,
    "han": "以 子 之 矛 ，陷 子之 盾，何如？",
    "word": "以",
    "options": [
      "Liên từ",
      "Giới từ",
      "Trợ từ",
      "Phó từ"
    ],
    "answer": 1,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào. ( Hoặc phía sau luôn là Động từ)",
    "page": 24,
    "hanViet": "Dĩ tử chi mâu, hãm tử chi thuẫn, hà như?",
    "meaning": "Lấy"
  },
  {
    "id": "97",
    "number": 97,
    "han": "以 子 之 矛 ，陷子之 盾，何 如？",
    "word": "之",
    "options": [
      "Liên từ",
      "Trợ từ kết cấu",
      "Trợ từ",
      "Phó từ"
    ],
    "answer": 1,
    "explanation": "TKC, Vì phía sau luôn là Danh từ",
    "page": 25,
    "hanViet": "Dĩ tử chi mâu, hãm tử chi thuẫn, hà như?",
    "meaning": "Của"
  },
  {
    "id": "98",
    "number": 98,
    "han": "不能視者為肓。",
    "word": "能",
    "options": [
      "Liên từ",
      "Trợ Động từ",
      "Giới từ",
      "Trợ từ"
    ],
    "answer": 1,
    "explanation": "TĐT biểu thị khả năng, phía sau luôn là Động từ.",
    "page": 25,
    "hanViet": "Bất năng thị giả vi manh",
    "meaning": "Có thể"
  },
  {
    "id": "99",
    "number": 99,
    "han": "今 爾 向日而 行，是 為 東 方。",
    "word": "爾",
    "options": [
      "Đại từ",
      "Phó từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "ĐT, Nhân xưng ngôi thứ 2 số ít, chỉ người đối diện.",
    "page": 25,
    "hanViet": "Kim nhĩ hướng nhật nhi hành, thị vi Đông phương",
    "meaning": "Cháu, con"
  },
  {
    "id": "100",
    "number": 100,
    "han": "今 爾 向 日 而 行 ，是 為 東 方。",
    "word": "向",
    "options": [
      "Giới từ",
      "Phó từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào.",
    "page": 26,
    "hanViet": "Kim nhĩ hướng nhật nhi hành, thị vi Đông phương",
    "meaning": "Hướng"
  },
  {
    "id": "101",
    "number": 101,
    "han": "今 爾 向 日 而 行，是 為 東 方。",
    "word": "是",
    "options": [
      "Đại từ",
      "Phó từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 0,
    "explanation": "ĐT, Vì sau nó luôn là Động từ.",
    "page": 26,
    "hanViet": "Kim nhĩ hướng nhật nhi hành, thị vi Đông phương",
    "meaning": "Đó"
  },
  {
    "id": "102",
    "number": 102,
    "han": "若 為 塵 垢 所 阻 。",
    "word": "為",
    "options": [
      "Phó từ",
      "Giới từ",
      "Trợ từ",
      "Liên từ"
    ],
    "answer": 1,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào. ( Hoặc phía sau nó luôn là Động từ)",
    "page": 26,
    "hanViet": "Nhược vi trần cấu sở trở",
    "meaning": "Bị, được"
  },
  {
    "id": "104",
    "number": 104,
    "han": "若 為 塵 垢 所 阻 。",
    "word": "所",
    "options": [
      "Phó từ",
      "Trợ từ",
      "Giới từ",
      "Liên từ"
    ],
    "answer": 1,
    "explanation": "TRT, Vì liền sau luôn là Động từ .",
    "page": 27,
    "hanViet": "Nhược vi trần cấu sở trở",
    "meaning": "Vô nghĩa"
  },
  {
    "id": "105",
    "number": 105,
    "han": "其 形 如箸。",
    "word": "其",
    "options": [
      "Giới từ",
      "Trợ từ",
      "Phó từ",
      "Đại từ"
    ],
    "answer": 3,
    "explanation": "ĐT, Vì thay thế, phía sau luôn là Danh từ .",
    "page": 27,
    "hanViet": "Kỳ hình như trợ",
    "meaning": "Nó, của"
  },
  {
    "id": "106",
    "number": 106,
    "han": "寂 者 不 為 苦樂 所 動 。",
    "word": "所",
    "options": [
      "Phó từ",
      "Liên từ",
      "Trợ từ",
      "Giới từ"
    ],
    "answer": 2,
    "explanation": "TRT, Vì liền kề phía sau là Động từ .",
    "page": 27,
    "hanViet": "Tịch giả bất vi khổ lạc sở động",
    "meaning": "Vô nghĩa"
  },
  {
    "id": "107",
    "number": 107,
    "han": "身為 宋國 笑 。",
    "word": "為",
    "options": [
      "Trợ từ",
      "Liên từ",
      "Giới từ",
      "Phó từ"
    ],
    "answer": 2,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào. ( Hoặc phía sau luôn là Động từ)",
    "page": 27,
    "hanViet": "Thân vi Tống quốc tiếu",
    "meaning": "Bị"
  },
  {
    "id": "108",
    "number": 108,
    "han": "此 房 子向 東 開 門。",
    "word": "向",
    "options": [
      "Phó từ",
      "Giới từ",
      "Liên từ",
      "Trợ từ"
    ],
    "answer": 1,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Phương vị từ xen vào.",
    "page": 28,
    "hanViet": "Thử phòng tử hướng Đông khai môn",
    "meaning": "Hướng"
  },
  {
    "id": "109",
    "number": 109,
    "han": "言 語 從 口 出 。",
    "word": "從",
    "options": [
      "Liên từ",
      "Trợ từ",
      "Phó từ",
      "Giới từ"
    ],
    "answer": 3,
    "explanation": "GT, Vì Giữa nó Động từ phía sau có Danh từ xen vào.",
    "page": 28,
    "hanViet": "Ngôn ngữ tòng khẩu xuất",
    "meaning": "Từ, theo"
  }
];
