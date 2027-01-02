---
title: notes-on-extremal-set-theory-1
date: 2026-12-31
category: miscellaneous/inbox/unclassified
---
# 极值集合论（一）：相交集合族、代数方法与圈法平均

> **预设读者基础**：对基础线性代数（向量空间维数、矩阵秩、实对称矩阵的正交对角化以及有限域 $\mathbb{F}_2$ 上的基本运算）和初等计数（组合数、双计数、离散期望）有一定了解；尚未系统学过极值集合论。

---

## 0. 极值集合论在问什么？

给定底集 $[n] := \{1, 2, \dots, n\}$，考察其幂集 $2^{[n]}$（或固定大小的 $k$-子集层 $\binom{[n]}{k}$）中的一个子集族 $\mathcal{F}$。如果要求 $\mathcal{F}$ 满足某种组合性质（例如两两交集的奇偶性、两两非空相交、或者互不包含），极值集合论围绕四个递进问题展开：

1. **最大规模**：满足条件的 $\mathcal{F}$ 最多能包含多少个集合？
2. **极值结构**：达到最大规模的 $\mathcal{F}$ 长什么样（是否唯一）？
3. **极大结构**：无法再添加任何新集合的“极大（maximal）”族，是否一定达到全局最大（extremal）？
4. **稳定性（近似极值）**：规模接近上界的集合族，结构上是否必然接近极值族？

作为本系列的第一篇，我们聚焦**对交集 $|A \cap B|$ 施加约束**的问题，并且只使用**不改动集合族本身的静态方法**：

- 当交集条件是**精确值或模 $2$ 同余**时（Oddtown、Even-Odd Town、Even Town、Fisher 不等式），把集合编码为示性向量，用**一次线性代数**（秩与正交补维数）即可一击致命；
- 当条件放宽为**非空相交 $|A \cap B| \ge 1$** 时（Erdős–Ko–Rado 定理），一次内积不再够用。我们先用纯组合的**局部化平均（Katona 圈法）**给出 EKR 界与星形族唯一性；
- 随后回到线性代数，展示两种升级路径如何重新攻克 EKR：**升次数（多项式方法）**与**换图谱（Kneser 图 + Hoffman 界）**，并在末尾顺手用 Kneser 图上的随机边平均给出交叉相交族的和界。

（改变集合族本身的**移位压缩法**与**下影 / Kruskal–Katona 定理**留在第二篇，**反链 / Sperner / LYM / Bollobás** 留在第三篇。）

### 基本记号与经典问题速览

对底集 $[n]$ 和集合族 $\mathcal{F} \subseteq 2^{[n]}$，全文统一使用下列记号：

- 补集：$\overline{A} := [n] \setminus A$；
- 含 $i$ 与不含 $i$ 的子族：$\mathcal{F}_i := \{A \in \mathcal{F} : i \in A\}$，$\mathcal{F}_{\bar i} := \{A \in \mathcal{F} : i \notin A\}$；
- 在 $X \subseteq [n]$ 上的迹（trace）：$\mathcal{F}|_X := \{A \cap X : A \in \mathcal{F}\}$；
- 星形族：在给定底层集合族（如 $2^{[n]}$ 或 $\binom{[n]}{k}$）中，固定元素 $i \in [n]$，记 $\mathrm{Star}_i := \{A : i \in A\}$。

整个极值集合论模块将依次解决以下经典问题：

| 问题名称 | 集合族条件 | 核心结论（预览） | 所在篇目 |
|---|---|---|---|
| Oddtown（Odd-Even Town） | $\lvert A \rvert$ 奇，$\lvert A \cap B \rvert$ 偶（$A \ne B$） | $\lvert \mathcal{F} \rvert \le n$ | 本篇 §1 |
| Even-Odd Town | $\lvert A \rvert$ 偶，$\lvert A \cap B \rvert$ 奇（$A \ne B$） | $n$ 奇时 $\le n$，$n$ 偶时 $\le n - 1$ | 本篇 §1 |
| Even Town | $\lvert A \cap B \rvert$ 偶（含 $A = B$） | $\lvert \mathcal{F} \rvert \le 2^{\lfloor n/2 \rfloor}$ | 本篇 §1 |
| 非一致 Fisher 不等式 | $\lvert A \cap B \rvert = d \ne 0$（$A \ne B$） | $\lvert \mathcal{F} \rvert \le n$ | 本篇 §1（HW4 T1） |
| Erdős–Ko–Rado（EKR） | $\mathcal{F} \subseteq \binom{[n]}{k}$，$A \cap B \ne \varnothing$（$n \ge 2k$） | $\lvert \mathcal{F} \rvert \le \binom{n-1}{k-1}$，$n > 2k$ 仅星形族 | 本篇 §2–§4、第二篇 |
| Bollobás 相交反链 | 反链、$\lvert A \rvert \le n/2$、$A \cap B \ne \varnothing$ | $\sum_{A \in \mathcal{F}} \binom{n-1}{\lvert A \rvert - 1}^{-1} \le 1$ | 第三篇 |
| Sperner 定理 | 反链（$A \not\subseteq B$） | $\lvert \mathcal{F} \rvert \le \binom{n}{\lfloor n/2 \rfloor}$ | 第三篇 |

---

## 1. 模交集与定值交集：线性代数方法

### 1.1 示性向量与 Gram 矩阵

对任意子集 $A \subseteq [n]$，定义它的**示性列向量** $v_A \in \{0, 1\}^n$，第 $i$ 个分量为 $1$ 当且仅当 $i \in A$（否则为 $0$）。对任意 $A, B \subseteq [n]$，两个示性向量的标准内积恰好记录它们的交集大小：

$$
v_A \cdot v_B = \sum_{i=1}^n (v_A)_i (v_B)_i = |A \cap B|.
$$

将 $\mathcal{F} = \{A_1, \dots, A_m\}$ 中各集合的示性向量按列排成一个 $n \times m$ 的**关联矩阵（incidence matrix）** $M$，则 $m \times m$ 的 **Gram 矩阵（交集矩阵）** 为

$$
M^{\mathsf T} M = \bigl(|A_i \cap A_j|\bigr)_{1 \le i, j \le m}.
$$

同一份 $0$-$1$ 矩阵 $M$ 既可以在 $\mathbb{R}$ 上看（此时 $v_A \cdot v_B$ 保留精确整数 $|A \cap B|$），也可以在 $\mathbb{F}_2$ 上看（此时 $2^{[n]} \cong \mathbb{F}_2^n$，向量加法对应集合对称差 $A \triangle B$，内积只保留 $|A \cap B| \bmod 2$）。两种视角共用的核心武器只有一条线性代数事实：

$$
\operatorname{rank}(M^{\mathsf T} M) \le \operatorname{rank}(M) \le n.
$$

只要能说明 $M^{\mathsf T} M$ 在某个域上满秩（或者秩接近 $m$），就能直接把 $|\mathcal{F}| = m$ 压到 $n$ 以内。

> 可以这么看待 $M$ . 假设 $n$ 元集为 $X$ , 我们有两个线性空间 $k[{X}]$ 和 $k[\mathcal{F}]$ , 分别是以 $X$ 元素为基, 和以 $\mathcal{F}$ 中子集为基生成的线性空间. 因为取定了一组基 $X$ , 对偶空间 $(k[{X}])^*$ 和 $k[{X}]$ ( 类似的, $(k[\mathcal{F}])^*$ 和 $k[\mathcal{F}]$ ) 有典范的同构 $f\mapsto \sum f(x)x$ . 
> 
> 一个自然的想法是将 $\mathcal{F}$ 中元素看成其示性函数, 从而这给出一个 $k[\mathcal{F}]\to (k[{X}])^*$ 的线性映射 ( $k[{X}]$ 对偶空间自然同构于 $k^X$ ) , 它的image是 $\mathcal{F}$-子集示性函数生成的子空间 ( 一般来说它不是单射, 譬如说 $m>n$ 时一定不是 ). 反过来, 我们也有对偶的线性映射, 它把 $x$ 看作 $\mathcal{F}$ 上 "包含 $x$" 的示性函数 $A\mapsto [x\in A]$ , 这给出一个 $k[{X}]\to (k[\mathcal{F}])^*$ 线性映射.
> 
> 现在 $M$ 每一列都对应一个 $\mathcal{F}$-子集的示性函数, 且 $M^{\mathsf{T}}$ 每一列对应一个 "包含 $x$" 的示性函数. 在上述 $k[{X}]$ 和对偶空间的自然同构下,  $M$ 就是将 $f\in k[\mathcal{F}]$ 看作 $(k[{X}])^*$ 中函数给出的线性映射; 反之, 将 $k[\mathcal{F}]$ 与 $(k[\mathcal{F}])^*$ 视同, $M^{\mathsf{T}}$ 就是将 $v\in k[{X}]$ 看作 $(k[\mathcal{F}])^*$ 中函数给出的线性映射.

> 注: 在 $\mathbb{Q}$ 上 $M$ 带有完整的信息, 而模 $p$ 则会损失一些信息 , 如果一些 $v_i$ 在模 $p$ 下线性无关, 则它们本身线性无关, 因此特征 $0$ 下 $M^{\mathsf{T}}M$ 最容易满秩. 具体来说, 模 $p$ 线性无关意味着 $p|\sum c_i v_i$ 则 $p|c_i$ , 因此如果 $\sum c_i v_i=0$ , 则每个 $c_i$ 被任意高次的 $p^n$ 整除, 从而等于 $0$ . 

### 1.2 Oddtown 与 Even-Odd Town

**定理 1.1（Oddtown / Odd-Even Town）**：设 $\mathcal{F} \subseteq 2^{[n]}$ 满足：
1. 对所有 $A \in \mathcal{F}$，$|A|$ 为奇数；
2. 对所有互异 $A, B \in \mathcal{F}$，$|A \cap B|$ 为偶数。

则 $|\mathcal{F}| \le n$。

*极值构造*：单元素集族 $\mathcal{F} = \bigl\{\{1\}, \{2\}, \dots, \{n\}\bigr\}$ 满足条件且 $|\mathcal{F}| = n$，说明上界紧。

*证明*：在 $\mathbb{F}_2$ 上考察 Gram 矩阵 $M^{\mathsf T} M$。条件 1 表明对角元 $|A| \equiv 1 \pmod 2$，条件 2 表明非对角元 $|A \cap B| \equiv 0 \pmod 2$，因此 $M^{\mathsf T} M = I_m$。于是

$$
|\mathcal{F}| = m = \operatorname{rank}_{\mathbb{F}_2}(I_m) = \operatorname{rank}_{\mathbb{F}_2}(M^{\mathsf T} M) \le \operatorname{rank}_{\mathbb{F}_2}(M) \le n. \quad \square
$$

（等价地，若 $\sum \lambda_i v_{A_i} = 0$ 于 $\mathbb{F}_2^n$，两边与 $v_{A_j}$ 作内积立得 $\lambda_j = 0$，故诸 $v_{A_i}$ 在 $\mathbb{F}_2^n$ 中线性无关。）

把条件里的奇偶对调，情况会发生微妙变化：所有集合都是偶数大小，使得全 $1$ 向量 $\mathbf{1} \in \mathbb{F}_2^n$ 自动与每一列正交，从而把 $M$ 的可用秩从 $n$ 压低了一维。

**定理 1.2（Even-Odd Town）**：设 $\mathcal{F} \subseteq 2^{[n]}$ 满足：
1. 对所有 $A \in \mathcal{F}$，$|A|$ 为偶数；
2. 对所有互异 $A, B \in \mathcal{F}$，$|A \cap B|$ 为奇数。

则当 $n$ 为奇数时 $|\mathcal{F}| \le n$；当 $n$ 为偶数时 $|\mathcal{F}| \le n - 1$。

*极值构造*：
- 对任意 $n \ge 2$，星形二元集族 $\mathcal{F} = \bigl\{\{1, 2\}, \{1, 3\}, \dots, \{1, n\}\bigr\}$ 满足 $|A| = 2$、$|A \cap B| = 1$，大小为 $n - 1$（说明 $n$ 为偶数时界紧）；
- 当 $n$ 为奇数时，所有单元素集的补集 $\mathcal{F} = \{[n] \setminus \{i\} : i \in [n]\}$ 满足 $|A| = n - 1$（偶）、$|A \cap B| = n - 2$（奇），大小为 $n$（说明 $n$ 为奇数时界紧）。

*证明*：令 $m = |\mathcal{F}|$，在 $\mathbb{F}_2$ 上工作。

第一步，估计 $\operatorname{rank}_{\mathbb{F}_2}(M)$。对全 $1$ 向量 $\mathbf{1} \in \mathbb{F}_2^n$，$(M^{\mathsf T}\mathbf{1})_A = |A| \equiv 0 \pmod 2$，即 $\mathbf{1} \in \ker(M^{\mathsf T})$。因此 $M$ 的 $n$ 个行向量线性相关，有

$$
\operatorname{rank}_{\mathbb{F}_2}(M) \le n - 1.
$$

第二步，计算 Gram 矩阵 $M^{\mathsf T} M = J_m - I_m$ 在 $\mathbb{F}_2$ 上的秩（$J_m$ 为 $m \times m$ 全 $1$ 矩阵）：
- 若 $m$ 为偶数，对任意向量 $x$ 若 $(J_m - I_m)x = 0$，则每个分量满足 $x_i = \sum_{j=1}^m x_j =: c$，即 $x = c\mathbf{1}$；从而 $c = \sum_{j=1}^m x_j = mc = 0$（因 $m$ 为偶数），故 $x = 0$，$J_m - I_m$ 可逆，秩为 $m$；
- 若 $m$ 为奇数，各行之和为 $(m - 1)\mathbf{1} = 0$，故秩至多为 $m - 1$；而其左上 $(m - 1) \times (m - 1)$ 主子阵属于偶数情形，满秩为 $m - 1$，因此秩恰为 $m - 1$。

合并两种情形即得 $\operatorname{rank}_{\mathbb{F}_2}(J_m - I_m) = m - [m\text{ 为奇数}]$。由 $\operatorname{rank}_{\mathbb{F}_2}(M^{\mathsf T}M) \le \operatorname{rank}_{\mathbb{F}_2}(M) \le n - 1$ 有

$$
m - [m\text{ 为奇数}] \le n - 1.
$$

若 $n$ 为偶数, 分类讨论一下 $m$ 奇偶性得 $m \le n-1$ ; 类似的若 $n$ 为奇数，则 $m \le n$。$\square$

### 1.3 Even Town：各向同性子空间

如果连对角元也变成偶数（$|A|$ 与 $|A \cap B|$ 全为偶数），那么 $M^{\mathsf T} M = 0$，秩界彻底失效——这并非方法弱了，而是此时集合族真的可以达到指数规模 $2^{\lfloor n/2 \rfloor}$！为什么是指数而不是线性？因为 $v_A \cdot v_B = 0$ 在线性组合下保持，整个**线性张成子空间**都满足条件，我们不再界定向量个数，而是界定**子空间的维数**。

**定理 1.3（Even Town）**：设 $\mathcal{F} \subseteq 2^{[n]}$ 满足对所有 $A, B \in \mathcal{F}$（包括 $A = B$），$|A \cap B|$ 为偶数，则

$$
|\mathcal{F}| \le 2^{\lfloor n/2 \rfloor}.
$$

*极值构造*：将 $[n]$ 中前 $2k$ 个元素（$k = \lfloor n/2 \rfloor$）配成 $k$ 对互不相交的二元块 $P_1 = \{1, 2\}, \dots, P_k = \{2k - 1, 2k\}$，取这些二元块的全部可能之并（共 $2^k$ 个集合，含空集），任意两集合的交仍是若干二元块之并，大小为偶数。

*证明*：令 $S := \operatorname{span}_{\mathbb{F}_2}\{v_A : A \in \mathcal{F}\} \subseteq \mathbb{F}_2^n$，记 $d := \dim_{\mathbb{F}_2} S$。因 $\mathcal{F} \subseteq S$（将集合与其示性向量等同），有 $|\mathcal{F}| \le |S| = 2^d$，故只需证明 $d \le n / 2$。

由条件 $v_A \cdot v_B = 0$ 及双线性性，对一切 $u, v \in S$ 均有 $u \cdot v = 0$，即 $S$ 是**各向同性子空间（isotropic subspace）**：$S \subseteq S^\perp := \{x \in \mathbb{F}_2^n : x \cdot v = 0,\ \forall v \in S\}$。

注意，虽然 $\mathbb{F}_2^n$ 上的标准点积是**非退化**双线性型 , 给出的 $x\mapsto \left<x,\cdot \right>$ 是 $\mathbb{F}_2^n$ 到对偶空间 $(\mathbb{F}_2^n)^*$ 的同构 ( 标准基打到其对偶基 ). 复合上将 $(\mathbb{F}_2^n)^*$ 中函数限制到 $S$ 上的映射, 就给出 $\mathbb{F}_2^n\to S^*$ 的满射, 且 $\ker$ 是 $S^{\perp}$ , 因此 $\dim S^{\perp}=n-\dim S$ , 从而 $\dim S\leqslant n-\dim S$ , 即 $d \le \lfloor n / 2 \rfloor$，因此 $|\mathcal{F}| \le 2^{\lfloor n/2 \rfloor}$。$\square$


### 1.4 实数域上的定值交集：非一致 Fisher 不等式（HW4 习题 1）

上面三个定理在 $\mathbb{F}_2$ 上解决模 $2$ 交集。如果交集条件是**精确整数值** $|A \cap B| = d$（$d \ne 0$），则直接把同一个 Gram 矩阵 $M^{\mathsf T} M$ 放在实数域 $\mathbb{R}$ 上，利用正定性或行列式引理一步即出上界 $n$。

> **HW4 Problem 1（非一致 Fisher 不等式 / Majumdar–Babai–Frankl）**：Let $\mathcal{F} \subseteq 2^{[n]}$. Suppose that $|A \cap B| = d$ for all $A, B \in \mathcal{F}$ with $A \neq B$ and for some fixed number $d \neq 0$. Prove that $|\mathcal{F}| \le n$. *(Hint: Use the linear algebraic method; matrix determinant lemma.)*

**证明**：设 $m = |\mathcal{F}|$，$\mathcal{F} = \{A_1, \dots, A_m\}$。若 $m \le 1$，对非空底集 $n \ge 1$ 结论平凡，以下设 $m \ge 2$。此时 $d = |A_1 \cap A_2|$ 是非零集合大小，故 $d \ge 1$；且对每个 $A_i \in \mathcal{F}$，任取 $j \ne i$ 有 $|A_i| \ge |A_i \cap A_j| = d$，从而 $c_i := |A_i| - d \ge 0$。

首先观察：**至多只有一个集合满足 $c_i = 0$**。因为若 $|A_i| = d$，则对任意 $j \ne i$ 有 $|A_i \cap A_j| = d = |A_i|$，即 $A_i \subseteq A_j$；若存在两个不同集合 $A_i, A_j$ 均满足大小为 $d$，则 $A_i \subseteq A_j$ 与 $|A_i| = |A_j|$ 推出 $A_i = A_j$，矛盾。

令 $M$ 为 $\mathcal{F}$ 在 $\mathbb{R}$ 上的 $n \times m$ 关联矩阵，考察 $m \times m$ Gram 矩阵

$$
G := M^{\mathsf T} M = D + d\,\mathbf{1}\mathbf{1}^{\mathsf T}, \qquad D := \operatorname{diag}(c_1, \dots, c_m),
$$

其中 $\mathbf{1} = (1, \dots, 1)^{\mathsf T} \in \mathbb{R}^m$。下面证明 $G$ 可逆（从而 $m = \operatorname{rank}_{\mathbb{R}}(G) \le \operatorname{rank}_{\mathbb{R}}(M) \le n$），给出两种等价验证：

**证法一（矩阵行列式引理，对应题目提示）**：

> **引理（矩阵行列式引理 / Matrix Determinant Lemma）**：设 $D$ 为可逆 $m \times m$ 矩阵，$u, v \in \mathbb{R}^m$ 为列向量，则
> $$
> \det(D + u v^{\mathsf T}) = \det(D)\bigl(1 + v^{\mathsf T} D^{-1} u\bigr).
> $$
> *证明*：提取 $D$ 得 $D + u v^{\mathsf T} = D\bigl(I_m + (D^{-1} u) v^{\mathsf T}\bigr)$。矩阵 $(D^{-1} u) v^{\mathsf T}$ 的秩至多为 $1$、迹为 $v^{\mathsf T} D^{-1} u$，故其特征值为 $v^{\mathsf T} D^{-1} u$（单重）与 $0$（$m - 1$ 重）；于是 $I_m + (D^{-1} u) v^{\mathsf T}$ 的特征值为 $1 + v^{\mathsf T} D^{-1} u$ 与 $m - 1$ 个 $1$，取行列式即得证。

将其用到 $G = D + d\,\mathbf{1}\mathbf{1}^{\mathsf T}$（取 $u = d\mathbf{1},\ v = \mathbf{1}$）：若所有 $c_i > 0$，则 $D$ 可逆，直接代入得

$$
\det(G) = \left(\prod_{i=1}^m c_i\right)\left(1 + d \sum_{i=1}^m \frac{1}{c_i}\right) > 0.
$$

若恰有一个 $c_i = 0$，不妨设 $c_1 = 0$ 且 $c_2, \dots, c_m > 0$。此时 $G$ 的第一行全为 $d$；将第一行分别从第 $2, \dots, m$ 行减去，矩阵化为上三角阵（对角元依次为 $d, c_2, \dots, c_m$），故 $\det(G) = d \prod_{i=2}^m c_i > 0$。

**证法二（二次型正定性，两种情形合一）**：对任意 $x = (x_1, \dots, x_m)^{\mathsf T} \in \mathbb{R}^m$，

$$
x^{\mathsf T} G x = \sum_{i=1}^m c_i x_i^2 + d\left(\sum_{i=1}^m x_i\right)^2 \ge 0.
$$

若 $x^{\mathsf T} G x = 0$，因 $d > 0$ 且至多一个 $c_i$ 为 $0$，所有 $c_j > 0$ 对应的 $x_j$ 必全为 $0$；代回 $d(\sum x_i)^2 = 0$，剩下的至多一个分量也必为 $0$。故 $G$ 严格正定，可逆。

综上，无论哪种情形均有 $\operatorname{rank}_{\mathbb{R}}(G) = m$，故 $|\mathcal{F}| = m \le \operatorname{rank}_{\mathbb{R}}(M) \le n$。$\square$

---

## 2. 非空相交族与 Erdős–Ko–Rado 定理：Katona 圈法

当约束从“精确值 / 模 $2$”放宽成**非空相交**（$|A \cap B| \ge 1$），一次线性代数立刻失效——因为 $|A \cap B|$ 的允许取值不再是单个常数。我们转向组合论的视角，先看整个幂集 $2^{[n]}$，再看固定层 $\binom{[n]}{k}$。

### 2.1 $2^{[n]}$ 中的相交族

**定义 2.1**：若集合族 $\mathcal{F} \subseteq 2^{[n]}$ 满足对任意 $A, B \in \mathcal{F}$ 均有 $A \cap B \ne \varnothing$，则称 $\mathcal{F}$ 为**相交族（intersecting family）**。

**命题 2.2**：设 $\mathcal{F} \subseteq 2^{[n]}$ 是相交族，则 $|\mathcal{F}| \le 2^{n-1}$。

*证明*：将 $2^{[n]}$ 划分为 $2^{n-1}$ 个互补配对 $\{A, \overline{A}\}$。因为 $A \cap \overline{A} = \varnothing$，$\mathcal{F}$ 在每一对中至多取一个，故 $|\mathcal{F}| \le 2^{n-1}$。$\square$

$2^{[n]}$ 中达到上界 $2^{n-1}$ 的极值结构远不唯一，最典型的两个例子是：
- **星形族** $\mathrm{Star}_i = \{S \subseteq [n] : i \in S\}$，大小 $2^{n-1}$；
- **多数族（majority family，$n$ 为奇数）**：$\mathcal{F} = \{A \subseteq [n] : |A| > n/2\}$。任意两集合满足 $|A| + |B| > n$，故必相交；由 $\binom{n}{k} = \binom{n}{n-k}$ 知其大小恰为 $2^{n-1}$。

有趣的是，在 $2^{[n]}$ 中“极大”与“极值”是一回事（回答了引言的第 3 个问题）：

**命题 2.3**：$2^{[n]}$ 中每个极大（不能再加任何集合）相交族的大小都恰好是 $2^{n-1}$。

*证明*：设 $\mathcal{F}$ 是极大相交族，只需证对每个 $A \subseteq [n]$，$A$ 与 $\overline{A}$ 恰有一个属于 $\mathcal{F}$。
1. **向上封闭**：若 $A \in \mathcal{F}$ 且 $A \subseteq B$，则 $B$ 与 $\mathcal{F}$ 中每个集合都相交，由极大性必有 $B \in \mathcal{F}$。
2. **自对偶**：已知 $A, \overline{A}$ 不能同属 $\mathcal{F}$。若 $A \notin \mathcal{F}$，由极大性将 $A$ 加入必破坏相交性，故存在 $B \in \mathcal{F}$ 使 $A \cap B = \varnothing$，即 $B \subseteq \overline{A}$；由向上封闭立得 $\overline{A} \in \mathcal{F}$。

因此 $\mathcal{F}$ 在全部 $2^{n-1}$ 对互补集合中每对恰取一个，大小必为 $2^{n-1}$。$\square$

### 2.2 $\binom{[n]}{k}$ 中的相交族：EKR 定理

现在把底层空间限制到固定大小层 $\binom{[n]}{k}$。此时多数族失效（集合大小锁死在 $k$），极值结构发生戏剧性刚化：

**定理 2.4（Erdős–Ko–Rado，1938/1961）**：设 $\mathcal{F} \subseteq \binom{[n]}{k}$ 为相交族（$k \ge 1$）。
- 若 $n < 2k$：任意两个 $k$-子集必相交，唯一极值族为 $\binom{[n]}{k}$。
- 若 $n = 2k$：每一对互补 $k$-子集 $\{A, \overline{A}\}$ 中至多取一个，故 $|\mathcal{F}| \le \frac{1}{2}\binom{2k}{k} = \binom{2k-1}{k-1}$，且极值族当且仅当在每对互补集合中恰取一个。此时极值族**不唯一**：例如在 $\binom{[4]}{2}$ 中，$\mathcal{F} = \bigl\{\{1, 2\}, \{2, 4\}, \{1, 4\}\bigr\}$ 大小为 $3 = \binom{3}{1}$，却不是星形族。
- 若 $n > 2k$：仍有 $|\mathcal{F}| \le \binom{n-1}{k-1}$，且**唯一的极值结构是星形族** $\mathrm{Star}_i = \{A \in \binom{[n]}{k} : i \in A\}$（$i \in [n]$）。

*(注：$k = 1$ 时 $n > 2$，相交族至多含一个单元素集，定理平凡成立；以下证明默设 $k \ge 2$。)*

### 2.3 Katona 圈法：局部化到圆周上

直接在全球性的 $\binom{[n]}{k}$ 中分析相交族较困难。Katona（1972）的核心思路是**降维局部化 + 对称平均**：把 $[n]$ 的元素排成一个圆周（循环排列 $\pi$，把旋转视为同一对象，共有 $(n - 1)!$ 个），只观察 $\mathcal{F}$ 中恰好落成圆周上连续 $k$-区间（$k$-arc）的子族 $\mathcal{F} \cap \mathcal{C}_\pi$，其中

$$
\mathcal{C}_\pi := \{I \subseteq [n] : I\text{ 是 }\pi\text{ 上的连续 }k\text{-区间}\} \qquad (|\mathcal{C}_\pi| = n).
$$

在单个圆周上，相交区间只有一维的左右位置关系，极值问题变得一目了然；随后对所有 $(n - 1)!$ 个循环排列双计数，圆周上的局部上界直接平均成全局的 EKR 上界。

**引理 2.5（Circle Lemma 及圆周唯一性）**：设 $n \ge 2k$，$\pi$ 是 $[n]$ 的一个循环排列。若 $\mathcal{E} \subseteq \mathcal{C}_\pi$ 是相交族，则 $|\mathcal{E}| \le k$。进一步，当 $n > 2k$ 时，等号 $|\mathcal{E}| = k$ 成立当且仅当 $\mathcal{E}$ 是圆周上的星形族，即存在唯一一点 $x_\pi \in [n]$ 使 $\mathcal{E} = \mathrm{Star}_{x_\pi} \cap \mathcal{C}_\pi$。

*证明*：若 $\mathcal{E} = \varnothing$ 则平凡。任取一个区间 $A = (a_1, a_2, \dots, a_k) \in \mathcal{E}$（沿顺时针方向排列）。由于每个区间长度均为 $k$，除 $A$ 本身外，任何与 $A$ 相交的 $k$-区间要么起点落在 $\{a_2, \dots, a_k\}$ 中，要么终点落在 $\{a_1, \dots, a_{k-1}\}$ 中。

对每个 $1 \le i \le k - 1$，记 $S_i$ 为以 $a_{i+1}$ 为起点的 $k$-区间，记 $T_i$ 为以 $a_i$ 为终点的 $k$-区间。它们构成 $k - 1$ 个配对 $\{S_i, T_i\}$，穷尽了所有与 $A$ 相交的其余 $k$-区间。因为 $T_i$ 止于 $a_i$、$S_i$ 始于紧邻其后的 $a_{i+1}$，两者合占 $2k \le n$ 个连续位置，因此 **$S_i \cap T_i = \varnothing$**。从而每对 $\{S_i, T_i\}$ 中至多有一个属于 $\mathcal{E}$，加上 $A$ 本身立得

$$
|\mathcal{E}| \le (k - 1) + 1 = k.
$$

现在设 $n > 2k$（即 $n \ge 2k + 1$）且 $|\mathcal{E}| = k$，此时每对 $\{S_i, T_i\}$（$1 \le i \le k - 1$）中必须**恰好**取一个。关键观察是：对任意相邻指标 $1 \le i \le k - 2$，区间 $T_i$ 止于 $a_i$、区间 $S_{i+1}$ 始于 $a_{i+2}$，中间隔着 $a_{i+1}$，三者一共占用 $k + 1 + k = 2k + 1 \le n$ 个不同圆周位置，因此

$$
T_i \cap S_{i+1} = \varnothing \qquad (1 \le i \le k - 2).
$$

这就禁止了“选 $T_i$ 的同时又选 $S_{i+1}$”！换言之，一旦选了 $S_{i+1}$，就必不能选 $T_i$、只能选 $S_i$。因此被选中的 $S_i$ 必构成某个前缀 $S_1, \dots, S_r$（$0 \le r \le k - 1$），而被选中的 $T_i$ 构成互补后缀 $T_{r+1}, \dots, T_{k-1}$。检查这 $k$ 个区间：
- $S_1, \dots, S_r$ 起点依次为 $a_2, \dots, a_{r+1}$，全都向右覆盖 $a_{r+1}$；
- $A = (a_1, \dots, a_k)$ 包含 $a_{r+1}$；
- $T_{r+1}, \dots, T_{k-1}$ 终点依次为 $a_{r+1}, \dots, a_{k-1}$，全都向左覆盖 $a_{r+1}$。

于是 $\mathcal{E}$ 恰好是所有包含 $x_\pi := a_{r+1}$ 的 $k$-区间，即 $\mathcal{E} = \mathrm{Star}_{x_\pi} \cap \mathcal{C}_\pi$。$\square$

*(注：上述证明也直接说明了为什么唯一性在 $n = 2k$ 处失效——此时 $2k + 1 > n$，$T_i$ 与 $S_{i+1}$ 绕过圆周另一侧重新相交，不再禁止同时选取。)*

#### 用圈法证明 EKR 上界（$n \ge 2k$）

对有序对 $(\pi, A)$（其中 $\pi$ 是循环排列，$A \in \mathcal{F} \cap \mathcal{C}_\pi$）用两种方式计数：

1. **先选循环排列 $\pi$**：共有 $(n - 1)!$ 个循环排列，由 Circle Lemma（引理 2.5）每个 $\pi$ 上至多有 $k$ 个区间属于 $\mathcal{F}$，故总数 $\le (n - 1)! \cdot k$。
2. **先选集合 $A \in \mathcal{F}$**：要使 $A$ 成为 $\pi$ 的连续 $k$-区间，只需将 $A$ 中 $k$ 个元素排成一段（$k!$ 种），其余 $n - k$ 个元素排在余下弧段（$(n - k)!$ 种）；因循环排列视旋转等同，起点位置不产生额外因子，故每个 $A$ 恰出现在 $k!(n - k)!$ 个循环排列中。

合并两种计数立得 $|\mathcal{F}| \cdot k!(n - k)! \le (n - 1)! \cdot k$，即

$$
|\mathcal{F}| \le \frac{k(n - 1)!}{k!(n - k)!} = \binom{n - 1}{k - 1}. \quad \square
$$

#### 用圈法证明 EKR 唯一性（$n > 2k$）

设 $n > 2k$ 且 $\mathcal{F} \subseteq \binom{[n]}{k}$ 是达到上界 $|\mathcal{F}| = \binom{n-1}{k-1}$ 的极值相交族。

既然上述双计数取到等号，则对**每一个**循环排列 $\pi$ 都必须有 $|\mathcal{F} \cap \mathcal{C}_\pi| = k$；由引理 2.5 的圆周唯一性，对每个 $\pi$ 都存在唯一中心点 $x_\pi \in [n]$，使得

$$
\mathcal{F} \cap \mathcal{C}_\pi = \mathrm{Star}_{x_\pi} \cap \mathcal{C}_\pi.
$$

固定一个循环排列 $\pi$，取 $\mathcal{C}_\pi$ 中分别以 $x_\pi$ 为终点和起点的两个 $k$-区间 $A, B$。它们都经过 $x_\pi$，故 **$A, B \in \mathcal{F}$ 且 $A \cap B = \{x_\pi\}$**（从而 $|A \cup B| = 2k - 1$）。

如果 $\mathcal{F}$ 中每个集合都包含 $x_\pi$，则 $\mathcal{F} \subseteq \mathrm{Star}_{x_\pi}$，由大小相等立得 $\mathcal{F} = \mathrm{Star}_{x_\pi}$。反设存在 $C \in \mathcal{F}$ 使 **$x_\pi \notin C$**。因 $\mathcal{F}$ 相交，必有 $A \cap C \ne \varnothing$ 且 $B \cap C \ne \varnothing$。我们的思路是**量身定制一个新循环排列 $\sigma$**，使 $C$ 成为 $\sigma$ 的 $k$-区间，从而利用 $\mathcal{F} \cap \mathcal{C}_\sigma = \mathrm{Star}_{x_\sigma} \cap \mathcal{C}_\sigma$ 在 $\sigma$ 上造出一个属于 $\mathcal{F}$ 却与 $A$ 或 $B$ 不交的 $k$-区间，导出矛盾。分两种情形：

**情形 1：$C \setminus (A \cup B) \ne \varnothing$。** 构造循环排列 $\sigma$，使其包含如下连续排列段（省略号处任意排剩余元素）：

$$
\sigma:\quad \underbrace{(A \setminus C \setminus \{x_\pi\})\;\;(A \cap C)}_{A \setminus \{x_\pi\}}\;\;\underbrace{(C \setminus (A \cup B))}_{\text{非空}}\;\;\underbrace{(B \cap C)\;\;(B \setminus C \setminus \{x_\pi\})\;\;(x_\pi)}_{B}\;\;\cdots
$$

按此排法，$C$ 和 $B$ 都是 $\sigma$ 上的连续 $k$-区间，故 $B, C \in \mathcal{F} \cap \mathcal{C}_\sigma = \mathrm{Star}_{x_\sigma} \cap \mathcal{C}_\sigma$，这意味着中心点必落在交集里：$x_\sigma \in B \cap C$。

现在观察紧挨在 $A \cap C$ 右侧、止于 $x_\pi$ 之前的连续弧段 $(C \setminus (A \cup B)) \cup (B \setminus \{x_\pi\})$：它与 $A$ 完全不相交，长度为 $|C \setminus (A \cup B)| + (k - 1) \ge 1 + (k - 1) = k$，并且包含 $B \cap C$（从而包含 $x_\sigma$）。因此在该弧段内必能截取一个包含 $x_\sigma$ 的连续 $k$-区间 $D \in \mathcal{C}_\sigma$。由 $x_\sigma \in D$ 知 $D \in \mathcal{F}$，却有 $D \cap A = \varnothing$，与 $A \in \mathcal{F}$ 矛盾。

**情形 2：$C \setminus (A \cup B) = \varnothing$**（即 $C \subseteq (A \cup B) \setminus \{x_\pi\}$）。因 $n \ge 2k + 1$ 而 $|A \cup B| = 2k - 1$，集合 $[n] \setminus (A \cup B)$ 至少有两个元素，任取两个互异元素 $u, v \notin A \cup B$，构造循环排列 $\sigma$ 包含如下连续段：

$$
\sigma:\quad u\;\;\underbrace{(A \setminus C \setminus \{x_\pi\})\;\;(A \cap C)}_{A \setminus \{x_\pi\}}\;\;\underbrace{(B \cap C)\;\;(B \setminus C \setminus \{x_\pi\})}_{B \setminus \{x_\pi\}}\;\;v\;\;x_\pi\;\;\cdots
$$

按此排法，$C = (A \cap C) \cup (B \cap C)$ 是 $\sigma$ 的 $k$-区间，故 $x_\sigma \in C$。同时记两个 $k$-区间

$$
A' := \{u\} \cup (A \setminus \{x_\pi\}) \in \mathcal{C}_\sigma, \qquad B' := (B \setminus \{x_\pi\}) \cup \{v\} \in \mathcal{C}_\sigma.
$$

显然 $A' \cap B = \varnothing$ 且 $B' \cap A = \varnothing$。再看 $x_\sigma \in C = (A \cap C) \sqcup (B \cap C)$ 的归属：若 $x_\sigma \in A \cap C$，则 $x_\sigma \in A' \implies A' \in \mathcal{F}$，与 $B \in \mathcal{F}$ 不交，矛盾；若 $x_\sigma \in B \cap C$，则 $x_\sigma \in B' \implies B' \in \mathcal{F}$，与 $A \in \mathcal{F}$ 不交，矛盾。

两种情形均矛盾，故不存在 $x_\pi \notin C$，即 $\mathcal{F} = \mathrm{Star}_{x_\pi}$。$\square$

---

## 3. 重返线性代数（一）：多项式方法再证 EKR

前面说一次线性代数抓不住“非空相交 $|A \cap B| \in \{1, \dots, k - 1\}$”，原因其实很简单：一个一次线性函数 $x \cdot v_A - c$ 只能在一个交集值上取零；如果允许的交集大小有 $k - 1$ 个值，只要把**次数从 $1$ 升到 $k - 1$**，照样可以构造出对角非零、非对角全零的求值矩阵！

### 3.1 多项式方法的一般框架与多线性多项式空间

设 $S$ 是一个有限集合，我们要估计 $|S|$。如果给每个 $s \in S$ 配一个落在某个已知有限维函数空间 $V \subseteq \mathbb{R}^X$ 中的函数 $P_s \in V$，那么只要证明这 $|S|$ 个函数线性无关，立刻就有 $|S| \le \dim_{\mathbb{R}} V$。

怎么验证线性无关？任选一个测试点集 $T \subseteq X$，将函数限制到 $T$ 上，得到线性映射 $V \to \mathbb{R}^T$（每个 $P_s$ 映成求值矩阵 $M := \bigl[P_s(t)\bigr]_{s \in S,\, t \in T}$ 的第 $s$ 行）。若限制后的向量 $\{P_s|_T : s \in S\}$ 线性无关——即 $M$ 满行秩——则原本的 $\{P_s : s \in S\}$ 必线性无关，于是

$$
|S| = \operatorname{rank}_{\mathbb{R}}(M) \le \dim_{\mathbb{R}} V.
$$

针对集合族 $\mathcal{F} \subseteq 2^{[n]}$，我们取定义域为布尔立方体 $X := \{0, 1\}^n$（把子集 $A$ 对应到示性向量 $V_A \in \{0, 1\}^n$，系数域取实数域 $\mathbb{R}$——**注意不是 $\mathbb{F}_2$**，否则后文的阶乘 $(k-1)!$ 在 $k \ge 3$ 时会模 $2$ 为零）。在 $X = \{0, 1\}^n$ 上，每个坐标满足 $x_j^2 = x_j$，因此任意次数至多为 $r$ 的 $n$ 元实多项式在 $\{0, 1\}^n$ 上都等价于一个次数至多为 $r$ 的**多线性多项式**（每个变量次数至多为 $1$），由所有单项式 $\prod_{j \in I} x_j$（$|I| \le r$）线性张成。故该空间维数至多为

$$
\dim_{\mathbb{R}} V_{\le r} = \binom{n}{\le r} := \sum_{i=0}^{r} \binom{n}{i}.
$$

### 3.2 热身：直接升次得到弱界 $\binom{n}{\le k - 1}$

设 $\mathcal{F} \subseteq \binom{[n]}{k}$ 是相交族。对每个 $A \in \mathcal{F}$，构造次数为 $k - 1$ 的实多项式

$$
P_A(x) := \prod_{i=1}^{k-1} (x \cdot V_A - i),
$$

其中 $x \cdot V_A = \sum_{j \in A} x_j$ 为实数域上的标准点积。代入 $x = V_B$（$B \in \mathcal{F}$）得 $P_A(V_B) = \prod_{i=1}^{k-1}(|A \cap B| - i)$：
- $A = B$ 时 $|A \cap A| = k$，故 $P_A(V_A) = (k - 1)! \ne 0$；
- $A \ne B$ 时由相交性 $1 \le |A \cap B| \le k - 1$，故 $P_A(V_B) = 0$。

于是求值矩阵 $\bigl[P_A(V_B)\bigr]_{A, B \in \mathcal{F}}$ 是对角元全为 $(k-1)!$ 的对角阵，满秩。因每个 $P_A$ 的次数为 $k - 1$，直接得到

$$
|\mathcal{F}| \le \binom{n}{\le k - 1}.
$$

### 3.3 扣掉低次冗余维数：精确证明 EKR 界（$n \ge 2k$）

（$k = 1$ 时 $|\mathcal{F}| \le 1 = \binom{n-1}{0}$ 平凡，以下设 $k \ge 2$。）上面的弱界 $\binom{n}{\le k - 1}$ 离目标 $\binom{n-1}{k-1}$ 到底多出了多少？由 Pascal 恒等式逐项相加得 $\binom{n}{\le k - 1} = \binom{n-1}{\le k - 1} + \binom{n-1}{\le k - 2}$，因此

$$
\binom{n}{\le k - 1} - \binom{n - 1}{k - 1} = 2\binom{n - 1}{\le k - 2}.
$$

这正好暴露了改进方向：空间 $V_{\le k-1}$ 中有高达 $2\binom{n-1}{\le k-2}$ 维的低次子空间白白浪费了！如果我们在多项式组 $\{P_A : A \in \mathcal{F}\}$ 之外，再**往同一个 $V_{\le k-1}$ 里塞进两批总数为 $2\binom{n-1}{\le k-2}$ 的辅助多项式**，并设法让总求值矩阵变成**分块上三角且各对角块满秩**，那就能把多出来的 $2\binom{n-1}{\le k-2}$ 维精准扣掉，把上界压到 $\binom{n-1}{k-1}$！

怎么自然地劈出两批各为 $\binom{n-1}{\le k-2}$ 个的多项式？固定一个元素 $a \in [n]$，把任意子集按是否含 $a$ 劈成两类，正好得到两批辅助族：
- $\mathcal{G} := \{S \subseteq [n] : a \in S,\ |S| \le k - 1\}$，大小为 $\binom{n-1}{\le k-2}$（去掉 $a$ 后剩 $[n]\setminus\{a\}$ 中大小 $\le k-2$ 的子集）；
- $\mathcal{H} := \{S \subseteq [n] : a \notin S,\ |S| \le k - 2\}$，大小也为 $\binom{n-1}{\le k-2}$。

对应地把 $\mathcal{F}$ 也按 $a$ 拆成 $\mathcal{F}_{\bar a}$ 与 $\mathcal{F}_a$。为了使四批多项式按顺序 $(\mathcal{F}_{\bar a},\ \mathcal{H},\ \mathcal{F}_a,\ \mathcal{G})$ 排成的求值矩阵呈**分块上三角**，我们依次为它们配好次数 $\le k - 1$ 的多项式 $P_A(x)$ 与测试点 $W_A \in \{0, 1\}^n$：

1. **让 $\mathcal{G}$ 排在最后且在其左侧三块全为零**：对 $S \in \mathcal{G}$，取 $P_S(x) := \prod_{j \in S} x_j$（含因子 $x_a$），测试点是示性向量 $W_S := V_S$。只要保证前三类测试点 $W_B$（$B \in \mathcal{F}_{\bar a} \cup \mathcal{H} \cup \mathcal{F}_a$）的**第 $a$ 维坐标全为 $0$**，$\mathcal{G}$ 对应的最后一行左侧三块就自动全为零！
2. **让 $\mathcal{F}_a$ 在 $\mathcal{H}$ 上自动为零**：对 $A \in \mathcal{F}_a$，取测试点 $W_A := V_{A \setminus \{a\}}$（不含 $a$），多项式取 $P_A(x) := \prod_{i=0}^{k-2}(x \cdot V_{A \setminus \{a\}} - i)$。因为 $\mathcal{H}$ 中集合大小至多 $k - 2$，对任意 $T \in \mathcal{H}$ 都有 $|T \cap (A \setminus \{a\})| \le k - 2$，自动落入根集 $\{0, \dots, k - 2\}$！
3. **让 $\mathcal{F}_a$ 在 $\mathcal{F}_{\bar a}$ 上也为零，同时 $\mathcal{F}_{\bar a}$ 对角非零**：将 $B \in \mathcal{F}_{\bar a}$ 的测试点改取“不含 $a$ 的补集” $W_B := V_{[n] \setminus B \setminus \{a\}}$（不含 $a$，且权重恒为 $n - k - 1$）。这样对 $A \in \mathcal{F}_a,\ B \in \mathcal{F}_{\bar a}$，点积 $W_B \cdot V_{A \setminus \{a\}} = |(A \setminus \{a\}) \setminus B|$；因 $A \cap B \ne \varnothing$ 且 $a \notin B$，$(A \setminus \{a\}) \cap B \ne \varnothing$，故 $|(A \setminus \{a\}) \setminus B| \le k - 2$，再次落入根集 $\{0, \dots, k - 2\}$。同时对 $A, B \in \mathcal{F}_{\bar a}$ 沿用 $P_A(x) := \prod_{i=1}^{k-1}(x \cdot V_A - i)$，此时 $W_B \cdot V_A = |A \setminus B|$（因 $a \notin A$）：$A = B$ 时为 $0$（多项式非零），$A \ne B$ 时由相交性落入 $\{1, \dots, k - 1\}$（为零）。
4. **让 $\mathcal{H}$ 在 $\mathcal{F}_{\bar a}$ 上为零且自身对角非零**：既然 $\mathcal{F}_{\bar a}$ 的测试点 $W_B$ 权重恒为 $n - k - 1$，只需把 $\mathcal{H}$ 的单项式乘上一次因子 $(x \cdot V_{[n]} - (n - k - 1))$，即对 $S \in \mathcal{H}$ 取
   $$
   P_S(x) := \left(\prod_{j \in S} x_j\right)\bigl(x \cdot V_{[n]} - (n - k - 1)\bigr), \qquad W_S := V_S.
   $$
   它的次数至多 $(k - 2) + 1 = k - 1$；在 $W_B$（$B \in \mathcal{F}_{\bar a}$）上因权重恰为 $n - k - 1$ 而为零；而在 $W_T$（$T \in \mathcal{H}$）上，因为 $n \ge 2k$ 保证 $|T| \le k - 2 < k - 1 \le n - k - 1$，一次因子 $|T| - (n - k - 1)$ 严格负值、绝不为零！

**完整核验分块矩阵**：将四类集合按 $(\mathcal{F}_{\bar a},\ \mathcal{H},\ \mathcal{F}_a,\ \mathcal{G})$ 排列（其中 $\mathcal{H}$ 与 $\mathcal{G}$ 内部各自按集合大小递增排列），求值矩阵 $M = \bigl[P_A(W_B)\bigr]$ 呈现精确的分块上三角结构：

$$
M = \begin{pmatrix}
M_{\mathcal{F}_{\bar a}, \mathcal{F}_{\bar a}} & * & 0 & * \\
0 & M_{\mathcal{H}, \mathcal{H}} & * & * \\
0 & 0 & M_{\mathcal{F}_a, \mathcal{F}_a} & 0 \\
0 & 0 & 0 & M_{\mathcal{G}, \mathcal{G}}
\end{pmatrix}.
$$

核查四个对角块全部满秩：
- $M_{\mathcal{F}_{\bar a}, \mathcal{F}_{\bar a}}$：对角元为 $(-1)^{k-1}(k - 1)! \ne 0$，非对角元为 $0$；
- $M_{\mathcal{H}, \mathcal{H}}$：矩阵元为 $\mathbf{1}_{S \subseteq T}\bigl(|T| - (n - k - 1)\bigr)$，按 $|S|$ 递增排成上三角阵，对角元 $|S| - (n - k - 1) \le -1 < 0$（此处用到 $n \ge 2k$）；
- $M_{\mathcal{F}_a, \mathcal{F}_a}$：对角元为 $(k - 1)! \ne 0$，非对角元因 $|(A \setminus \{a\}) \cap (B \setminus \{a\})| \in \{0, \dots, k - 2\}$ 全为 $0$；
- $M_{\mathcal{G}, \mathcal{G}}$：矩阵元为 $\mathbf{1}_{S \subseteq T}$，按 $|S|$ 递增排成上三角阵，对角元全为 $1$。

因此 $M$ 满秩，所有多项式在 $V_{\le k-1}$ 中线性无关，于是

$$
|\mathcal{F}| + |\mathcal{H}| + |\mathcal{G}| \le \dim_{\mathbb{R}} V_{\le k-1} = \binom{n}{\le k - 1} = \binom{n - 1}{\le k - 1} + \binom{n - 1}{\le k - 2}.
$$

代入 $|\mathcal{H}| = |\mathcal{G}| = \binom{n - 1}{\le k - 2}$ 并移项，立即得到精确的 EKR 界：

$$
|\mathcal{F}| \le \binom{n - 1}{\le k - 1} - \binom{n - 1}{\le k - 2} = \binom{n - 1}{k - 1}. \quad \square
$$

---

## 4. 重返线性代数（二）：Kneser 图与谱方法

另一种线性代数升级路线，不再把集合映成 $\mathbb{R}^n$ 中的向量，而是把**整个 $\binom{[n]}{k}$ 当作一张图的顶点集**，把“相交”翻译成图论里的“独立集”，再用邻接矩阵的特征值直接压制独立数。

### 4.1 Kneser 图 $K(n, k)$

**定义 4.1（Kneser 图）**：给定整数 $n, k$，**Kneser 图** $K(n, k)$ 定义为：
- 顶点集 $V = \binom{[n]}{k}$，$N := |V| = \binom{n}{k}$；
- 边集：两顶点 $A, B \in \binom{[n]}{k}$ 相邻（记作 $A \sim B$）当且仅当 **$A \cap B = \varnothing$**。

显然，每个顶点 $A$ 与补集 $[n] \setminus A$ 中的所有 $k$-子集相连，故 $K(n, k)$ 是 $d$-正则图，其中 $d = \binom{n-k}{k}$。

- $n < 2k$ 时无边（空图）；
- $n = 2k$ 时每个顶点只与补集相连，$K(2k, k)$ 是由 $\frac{1}{2}\binom{2k}{k}$ 条互不相交的边组成的完美匹配（例如 $K(4, 2)$ 是 $3$ 条不交边）；
- $n = 5, k = 2$ 时，$K(5, 2)$ 就是著名的 Petersen 图（$10$ 个顶点，$3$-正则）。

**关键翻译**：回忆图 $G = (V, E)$ 的**独立集（independent set / coclique）**是指两两不相邻的顶点子集，最大独立集大小称为**独立数** $\alpha(G)$。按 Kneser 图的边定义，两顶点不相邻 $\iff$ 两集合相交，因此

$$
\mathcal{F} \subseteq \binom{[n]}{k}\text{ 是相交族} \quad \Longleftrightarrow \quad \mathcal{F}\text{ 是 }K(n, k)\text{ 的独立集},
$$

从而估计相交族最大规模等价于估计 $\alpha(K(n, k))$。

### 4.2 Hoffman 界（Ratio Bound）

对 $N$ 个顶点的 $d$-正则图 $G$（$d > 0$），设其邻接矩阵 $A$（实对称矩阵）的特征值按降序排为 $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_N$。因为每行和均为 $d$，全 $1$ 向量 $\mathbf{1}$ 满足 $A\mathbf{1} = d\mathbf{1}$；又对 $A$ 的任意特征向量 $v$（$Av = \lambda v$），取绝对值最大的分量 $|v_i|$ 有 $|\lambda|\,|v_i| = |(Av)_i| \le \sum_{y \sim i} |v_y| \le d|v_i|$，故所有特征值满足 $|\lambda| \le d$，从而 $\lambda_1 = d$。同时 $\sum_{j=1}^N \lambda_j = \operatorname{tr}(A) = 0$，由 $d > 0$ 知最小特征值必满足 $\lambda_N < 0$。

**定理 4.2（Hoffman 界 / Ratio Bound）**：设 $G$ 是 $N$ 顶点的 $d$-正则图（$d > 0$），邻接矩阵 $A$ 的最大、最小特征值分别为 $\lambda_1 = d$ 与 $\lambda_N < 0$，则其独立数满足

$$
\alpha(G) \le \frac{N}{1 - \lambda_1 / \lambda_N} = \frac{-\lambda_N}{d - \lambda_N}\,N.
$$

此外，若独立集 $S$ 达到等号，则其去均值示性向量 $u_S - \frac{|S|}{N}\mathbf{1}$ 必是 $A$ 对应最小特征值 $\lambda_N$ 的特征向量。

*证明*：设 $S \subseteq V$ 是大小为 $\alpha := |S| > 0$ 的独立集，$u \in \{0, 1\}^N$ 为 $S$ 的示性向量。$S$ 为独立集恰好等价于二次型

$$
u^{\mathsf T} A u = \sum_{x, y \in S} A_{xy} = 0.
$$

由于 $A$ 实对称且 $A\mathbf{1} = d\mathbf{1}$，整个空间正交分解为 $A$-不变子空间之和 $\mathbb{R}^N = \mathbb{R}\mathbf{1} \oplus \mathbf{1}^\perp$。将 $u$ 沿此分解拆为常值分量与零和分量：

$$
u = \frac{\alpha}{N}\mathbf{1} + w, \qquad w := u - \frac{\alpha}{N}\mathbf{1} \perp \mathbf{1}.
$$

由 $\|u\|^2 = \alpha$ 与 $\bigl\|\frac{\alpha}{N}\mathbf{1}\bigr\|^2 = \frac{\alpha^2}{N}$，勾股定理给出 $\|w\|^2 = \alpha - \frac{\alpha^2}{N}$。

现在计算 $0 = u^{\mathsf T} A u$。因为 $w \perp \mathbf{1}$ 且 $A\mathbf{1} = d\mathbf{1}$，交叉项 $w^{\mathsf T} A \mathbf{1} = 0$；而在 $\mathbf{1}^\perp$ 上 $A$ 的全部特征值 $\ge \lambda_N$，故由瑞利商有 $w^{\mathsf T} A w \ge \lambda_N \|w\|^2$（等号当且仅当 $Aw = \lambda_N w$）。代入即得

$$
0 = u^{\mathsf T} A u = d\left\|\frac{\alpha}{N}\mathbf{1}\right\|^2 + w^{\mathsf T} A w \ge d\,\frac{\alpha^2}{N} + \lambda_N\left(\alpha - \frac{\alpha^2}{N}\right).
$$

两边除以 $\alpha > 0$ 并整理为 $(d - \lambda_N)\frac{\alpha}{N} \le -\lambda_N$，注意到 $d - \lambda_N > 0$ 即得

$$
\alpha \le \frac{-\lambda_N}{d - \lambda_N}\,N = \frac{N}{1 - d / \lambda_N}.
$$

等号成立当且仅当 $w^{\mathsf T} A w = \lambda_N \|w\|^2$，即 $w = u - \frac{\alpha}{N}\mathbf{1}$ 是对应 $\lambda_N$ 的特征向量。$\square$

*注（半正定矩阵等价视角）*：把上面的不等式 $w^{\mathsf T}(A - \lambda_N I)w \ge 0$ 代入 $w = u - \frac{1}{N}Ju$ 展开（其中 $J = \mathbf{1}\mathbf{1}^{\mathsf T}$），正好化为 $u^{\mathsf T} E u \ge 0$，其中

$$
E := A - \frac{d - \lambda_N}{N}J - \lambda_N I.
$$

矩阵 $E$ 在 $\mathbf{1}$ 上的特征值为 $d - (d - \lambda_N) - \lambda_N = 0$，在 $\mathbf{1}^\perp$（满足 $Jv = 0$）上的特征值为 $\lambda_j - \lambda_N \ge 0$，因此 $E$ 半正定（且其在 $S$ 对应的 $\alpha \times \alpha$ 主子阵为 $-\frac{d-\lambda_N}{N}J_\alpha - \lambda_N I_\alpha$，这正是课堂笔记中用半正定矩阵 $E$ 证明 Hoffman 界的写法）。两种写法本质完全相同，正交分解视角能一眼看出每项的来源。

### 4.3 Kneser 图的谱与 EKR 的谱证明

要将 Hoffman 界套到 $K(n, k)$（$n \ge 2k$）上，只需知道它的全部特征值（特别是最小特征值）：

**定理 4.3（Kneser 图的谱）**：当 $n \ge 2k$ 时，$\mathbb{R}^{\binom{[n]}{k}}$ 具有正交直和分解 $\mathbb{R}^{\binom{[n]}{k}} = \bigoplus_{i=0}^{k} V_i$，其中 $\dim V_i = \binom{n}{i} - \binom{n}{i - 1}$（约定 $\binom{n}{-1} = 0$），且 Kneser 图 $K(n, k)$ 的邻接矩阵 $A$ 在每个子空间 $V_i$ 上作用为标量乘法：

$$
\lambda^{(i)} = (-1)^i \binom{n - k - i}{k - i}, \qquad 0 \le i \le k.
$$

（特别地，当 $n > 2k$ 时这 $k + 1$ 个特征值绝对值严格递减、两两互异，各自重数即 $\dim V_i$；当 $n = 2k$ 时 $\lambda^{(i)} = (-1)^i$，合并后只有 $\pm 1$ 两个特征值，重数各为 $\frac{1}{2}\binom{2k}{k}$。）

事实上，**完全不需要把谱公式当作黑盒**——只用 $i$-星的示性向量和容斥原理，几行就能直接算出全部特征值！

对每个 $0 \le i \le k$ 和 $I \in \binom{[n]}{i}$，令 $v_I \in \mathbb{R}^{\binom{[n]}{k}}$ 为 $i$-星 $\mathrm{Star}_I = \bigl\{K \in \binom{[n]}{k} : I \subseteq K\bigr\}$ 的示性向量，记 $U_i := \operatorname{span}_{\mathbb{R}}\bigl\{v_I : I \in \binom{[n]}{i}\bigr\}$。

1. **嵌套滤链**：对任意 $I' \in \binom{[n]}{i - 1}$，每个含 $I'$ 的 $k$-子集 $K$ 恰包含 $k - i + 1$ 个含 $I'$ 的 $i$-子集 $I$，故 $(k - i + 1) v_{I'} = \sum_{I \supset I'} v_I \in U_i$。又 $U_0 = \mathbb{R}\mathbf{1}$、$U_k = \mathbb{R}^{\binom{[n]}{k}}$（$k$-星示性向量即标准基），得到嵌套子空间链
   $$
   \mathbb{R}\mathbf{1} = U_0 \subset U_1 \subset \cdots \subset U_k = \mathbb{R}^{\binom{[n]}{k}}.
   $$
2. **$A$ 在各层上的作用与特征值**：对任意 $I \in \binom{[n]}{i}$ 和 $K \in \binom{[n]}{k}$，$(A v_I)(K)$ 计数与 $K$ 不交且包含 $I$ 的 $k$-子集个数——若 $K \cap I \ne \varnothing$ 则为 $0$，若 $K \cap I = \varnothing$ 则需从 $[n] \setminus (K \cup I)$ 中补选 $k - i$ 个元素，恰有 $\binom{n - k - i}{k - i}$ 个。再对条件 $K \cap I = \varnothing$ 做容斥展开：
   $$
   (A v_I)(K) = \binom{n - k - i}{k - i}\,\mathbf{1}_{K \cap I = \varnothing} = \binom{n - k - i}{k - i}\sum_{J \subseteq I} (-1)^{|J|} v_J(K).
   $$
   上式右端除 $J = I$ 这一项外，其余所有 $J \subsetneq I$ 都落在 $U_{i - 1}$ 中，因此
   $$
   A v_I \equiv (-1)^i \binom{n - k - i}{k - i}\, v_I \pmod{U_{i - 1}}.
   $$
   这立即表明每个 $U_i$ 都是 $A$-不变子空间；进而令正交层 $V_i := U_i \cap U_{i - 1}^\perp$（$V_0 := U_0$），因 $A$ 对称且 $A(U_{i - 1}) \subseteq U_{i - 1}$，有 $A(V_i) \subseteq V_i$，从而对任意 $v \in V_i$，上面同余式里落在 $U_{i - 1}$ 的余项必同时在 $V_i \subseteq U_{i - 1}^\perp$ 中而为零，即
   $$
   A v = (-1)^i \binom{n - k - i}{k - i}\, v \qquad (\forall\, v \in V_i).
   $$

由于 $\mathbb{R}^{\binom{[n]}{k}} = V_0 \oplus V_1 \oplus \cdots \oplus V_k$，$A$ 的全部特征值必取自 $\bigl\{(-1)^i \binom{n - k - i}{k - i} : 0 \le i \le k\bigr\}$！（至于各特征空间的重数 $\dim V_i = \binom{n}{i} - \binom{n}{i - 1}$，只需再验证当 $n \ge 2k$ 时诸 $v_I$（$|I| = i$）线性无关、即 $\dim U_i = \binom{n}{i}$；而推导 EKR 上界甚至连重数都不需要——只要知道 $f_1 := v_{\{1\}} - \frac{k}{n}\mathbf{1} \in V_1 \setminus \{0\}$，立知 $\lambda^{(1)} = -\binom{n - k - 1}{k - 1}$ 确为特征值，顺带印证了 Hoffman 界（定理 4.2）的等号条件！）

**用谱方法推导 EKR 界（$n \ge 2k$）**：先检查哪个 $\lambda^{(i)}$ 最大、哪个最小。对任意 $0 \le i < k$，因为 $n \ge 2k$ 蕴含 $n - k - i \ge k - i > 0$，相邻绝对值之比满足

$$
\frac{|\lambda^{(i+1)}|}{|\lambda^{(i)}|} = \frac{\binom{n - k - i - 1}{k - i - 1}}{\binom{n - k - i}{k - i}} = \frac{k - i}{n - k - i} \le 1.
$$

所以 $|\lambda^{(i)}|$ 随 $i$ 单调不增；再由符号 $(-1)^i$ 交替可知，最大特征值必在 $i = 0$ 处取得（$\lambda_1 = \binom{n - k}{k}$），最小特征值必在 $i = 1$ 处取得（$\lambda_N = -\binom{n - k - 1}{k - 1}$）。代入 Hoffman 界（定理 4.2）：

$$
|\mathcal{F}| \le \alpha(K(n, k)) \le \frac{\binom{n}{k}}{1 - \dfrac{\binom{n - k}{k}}{-\binom{n - k - 1}{k - 1}}} = \frac{\binom{n}{k}}{1 + \dfrac{n - k}{k}} = \frac{k}{n}\binom{n}{k} = \binom{n - 1}{k - 1}. \quad \square
$$

### 4.4 附：Kneser 图上的交叉相交族和界

作为 Kneser 图视角的一个短小应用（也是第 7 讲末尾补充的定理），把“单族相交”推广为**两族交叉相交**：称 $\mathcal{F}_1, \mathcal{F}_2 \subseteq 2^{[n]}$ 是**交叉相交的（cross-intersecting）**，如果对任意 $A \in \mathcal{F}_1,\ B \in \mathcal{F}_2$ 均有 $A \cap B \ne \varnothing$。（单族相交即 $\mathcal{F}_1 = \mathcal{F}_2$ 的特例。）

**定理 4.4（$\binom{[n]}{k}$ 中交叉相交族的和界）**：设 $n \ge 2k$，若 $\mathcal{F}_1, \mathcal{F}_2 \subseteq \binom{[n]}{k}$ 交叉相交，则

$$
|\mathcal{F}_1| + |\mathcal{F}_2| \le \binom{n}{k}.
$$

进一步，当 $n > 2k$ 时，等号成立当且仅当 $(\mathcal{F}_1, \mathcal{F}_2) = \bigl(\binom{[n]}{k}, \varnothing\bigr)$ 或 $\bigl(\varnothing, \binom{[n]}{k}\bigr)$。

*证明*：在 Kneser 图 $K(n, k)$ 中均匀随机选取一条有向边 $(A, B)$（即均匀随机取一对满足 $A \cap B = \varnothing$ 的有序 $k$-子集对）。由对称性，$A$ 与 $B$ 各自的边缘分布都是在 $\binom{[n]}{k}$ 上的均匀分布。

因 $\mathcal{F}_1, \mathcal{F}_2$ 交叉相交，对任意不交对 $(A, B)$ 不可能同时有 $A \in \mathcal{F}_1$ 与 $B \in \mathcal{F}_2$，即 $\mathbf{1}_{A \in \mathcal{F}_1} + \mathbf{1}_{B \in \mathcal{F}_2} \le 1$。两边取期望：

$$
1 \ge \mathbb{E}[\mathbf{1}_{A \in \mathcal{F}_1}] + \mathbb{E}[\mathbf{1}_{B \in \mathcal{F}_2}] = \frac{|\mathcal{F}_1|}{\binom{n}{k}} + \frac{|\mathcal{F}_2|}{\binom{n}{k}},
$$

故 $|\mathcal{F}_1| + |\mathcal{F}_2| \le \binom{n}{k}$。

现在设 $n > 2k$ 且等号成立，则对 Kneser 图中的**每一条**有向边 $(A, B)$ 必有 $\mathbf{1}_{A \in \mathcal{F}_1} + \mathbf{1}_{B \in \mathcal{F}_2} = 1$（即 $A \in \mathcal{F}_1 \iff B \notin \mathcal{F}_2$）。由此立即推出：**若 $A \sim B \sim A'$ 是 $K(n, k)$ 中一条长为 $2$ 的路径，则 $A \in \mathcal{F}_1 \iff B \notin \mathcal{F}_2 \iff A' \in \mathcal{F}_1$**。

观察任意两个只差一个元素的 $k$-子集 $A, A'$（$|A \cap A'| = k - 1$）：此时 $|A \cup A'| = k + 1$，因为 $n \ge 2k + 1$，余下元素个数 $n - k - 1 \ge k$，故存在 $k$-子集 $B \subseteq [n] \setminus (A \cup A')$ 同时与 $A, A'$ 不交，从而 $A \sim B \sim A'$ 构成长为 $2$ 的路径，于是 $A \in \mathcal{F}_1 \iff A' \in \mathcal{F}_1$。通过逐个替换元素，任意两个 $k$-子集都可以经由一串只差一个元素的步子相连，故若 $\mathcal{F}_1 \ne \varnothing$ 则必有 $\mathcal{F}_1 = \binom{[n]}{k}$，进而 $\mathcal{F}_2 = \varnothing$。$\square$

*(注：若 $n = 2k$，则 $K(2k, k)$ 是二部图，等号结构并不唯一——只需在每对互补集合 $\{A, \overline{A}\}$ 中任取一个同时放入 $\mathcal{F}_1$ 和 $\mathcal{F}_2$，就满足交叉相交且 $|\mathcal{F}_1| + |\mathcal{F}_2| = \binom{2k}{k}$。至于要求两族均非空时的更精细交叉相交结果，如 Hilton 定理，则需要下影与 Kruskal–Katona 理论，我们留到第二篇展开。)*

---

## 小结：四种静态视角对照

| 方法 | 核心机制 | 适用范围与强项 | 本篇核心结果 |
|---|---|---|---|
| $\mathbb{F}_2$ / $\mathbb{R}$ 一次线性代数 | 示性向量内积 $v_A \cdot v_B = \lvert A \cap B \rvert$，控 Gram 矩阵秩或各向同性子空间维数 | 精确交集或模交集条件，极简短 | Oddtown、Even-Odd、Even Town、非一致 Fisher（HW4 T1） |
| Katona 圈法（局部化平均） | 限制到循环排列上的连续 $k$-区间，再用双计数全局平均 | 无需代数结构，直观且能直接推出 EKR 唯一性 | EKR 界与 $n > 2k$ 星形族唯一性 |
| 多项式方法 | 升次至 $k - 1$ 消去多个交集值，再用辅助族拼分块上三角阵扣冗余维数 | 极易推广到一般 $L$-相交系统（如 Ray-Chaudhuri–Wilson 定理） | EKR 弱界 $\binom{n}{\le k-1}$ 与精确界 $\binom{n-1}{k-1}$ |
| 谱方法（Kneser 图 + Hoffman 界） | 相交族 $\leftrightarrow$ 独立集，$u^{\mathsf T}Au = 0$ 在 $\mathbf{1} \oplus \mathbf{1}^\perp$ 上由特征值压界 | 可统一推广到广义图/结合方案与加权情形，且等号给出特征空间刻画 | Hoffman 界、Kneser 谱推 EKR、交叉相交和界 |
