---
title: "notes-on-homological-algebra-1"
date: 2026-10-25
articleId: notes-on-homological-algebra-1
category: miscellaneous/inbox/unclassified
---

关于simplicial homology: 边缘算子可以这么考虑. 对单纯形 $\sigma=[v_0,\cdots,v_k]$ , 我们希望有一个到 $C_{k-1}$ 的边缘算子, 它有边界的几何意义, 所以应当是 $\sigma_i=[v_0, \dots, \hat{v}_i, \dots, v_k]$ 的线性组合. 假设 $d\sigma=\sum a_i \sigma_i$ , 考虑 $k$ 维空间中交换相邻两列 $i,i+1$ 的线性算子 $T$, 它交换 $\sigma_i, \sigma_{i+1}$ 并且对其余的 $j$ ,  $T\sigma_j=-\sigma_j$ , 而左边 $T\sigma=-\sigma$ , 对比系数可知 $a_i=-a_{i+1}$ , 从而一种合理的定义方式就是取 $a_i=(-1)^i$ .

比如说对 $[v_0,v_1]$ , 代入得到 $v_1-v_0$ ; 对 $[v_0,v_1,v_2]$ , 它代入计算就得到$$[v_1,v_2] - [v_0,v_2] + [v_0,v_1]$$和定向的直观很符合..

一般的 $H_k$ 的维数如直观一样, 衡量 $k$ 维"洞"的数量. 特别的, 一般 $H_0$ 的维数是连通分支的块数, 此时 $Z_0$ 是全体函数, 而 $B_0$ 则是 $v_i-v_j$ 这样的边界; 而对比如说空心 $n$ 维单纯形 ( 比如说 $n+1$ 维单纯形的边界, 如空心四面体, 此时 $n$ 维单纯形是三角形... ),  $H_n=Z_n$ , 则 $Z_n$ 由 $\sum (-1)^i\sigma_i$ 生成, 事实上假设 $\sum a_i\sigma_i$ 属于它, 取 $d$ 后, 每个 $n-1$ 维单纯形 $\tau_{ij}$ ( 假设删去 $i,j$ 得到) 恰好是两个 $n$ 维单纯形 $\sigma_i,\sigma_j$ 的面 (删去两个点的不同顺序) , 两者的对 ${\tau}_{ij}$ 系数的贡献需要满足 $(-1)^ja_i=(-1)^ia_j$ ...

关于Cech上同调