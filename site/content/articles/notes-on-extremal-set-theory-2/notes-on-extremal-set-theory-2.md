---
title: notes-on-extremal-set-theory-2
date: 2027-01-01
category: miscellaneous/inbox/unclassified
---
# 极值集合论（二）：移位压缩、下影与 Kruskal–Katona 定理

> **预设读者基础**：了解基本组合计数与数学归纳法，熟悉第一篇中的相交族、星形族 $\mathrm{Star}_i$、Erdős–Ko–Rado 定理陈述以及 Kneser 图 $K(n, k)$ 的定义（即使未读第一篇，只需记住 EKR 与 Kneser 图的定义即可独立阅读本篇）。

---

## 0. 从“静态计数”到“动态变形（移位压缩）”

第一篇里我们处理相交族时，所有方法（线性代数、Katona 圈法、多项式、图谱）都是**静态的**：直接面对给定的任意杂乱集合族 $\mathcal{F}$，设法给 $|\mathcal{F}|$ 找一个上界。

这一篇转向极值集合论中威力最广的**动态变形思想——移位压缩（shifting / compression）**。它的核心策略极其朴素：面对一个结构杂乱的集合族 $\mathcal{F}$，不急着直接计数，而是反复施加一类简单操作，在不改变集合族大小 $|\mathcal{F}|$、也不破坏目标约束（如相交性、下影规模或 VC 维数）的前提下，把集合中的元素不断往小编号方向推挤，最终压成一个高度规整的“左压缩族”。在左压缩族上，复杂的全局问题往往按单个元素一劈两半，用几行归纳就能解决。

本篇用这根主轴依次打通三块核心内容：
- **移位法入门（§1）**：定义层内移位算子 $S_{ij}$，用它重证 EKR 定理及其唯一性，并直接推广到 $t$-相交族与 $t$-星（覆盖 HW4 Problem 2）；
- **序、下影与 Kruskal–Katona 定理（§2–§4）**：解决布尔格上的**离散等周问题**——在 $\binom{[n]}{k}$ 中固定大小 $|\mathcal{F}| = m$，怎样摆放才能使向下一层投射出的下影 $\partial\mathcal{F}$ 最小？答案是 colex 序的初始段，而 Frankl 的证明核心正是“移位不增大下影”（覆盖 HW4 Problems 3–5），随后立刻收割它在 EKR、Hilton 交叉相交和 Katona (1964) 中的应用；
- **全格下移位与 VC 维数（§5）**：把层内移位 $S_{ij}$（用小元素换大元素）改为全格下移位 $S_i$（直接删去元素 $i$），把任意族压成下闭族（单纯复形），几行证完 Sauer–Shelah–Perles 引理。

---

## 1. 移位法入门：EKR 定理与 $t$-星的压缩证明

### 1.1 移位算子 $S_{ij}$ 与左压缩族

固定底集 $[n] = \{1, 2, \dots, n\}$ 和两个互异元素 $1 \le i < j \le n$。对集合族 $\mathcal{F} \subseteq 2^{[n]}$，我们想把其中含 $j$ 而不含 $i$ 的集合的 $j$ 换成 $i$；但如果替换后的集合 $(A \setminus \{j\}) \cup \{i\}$ 已经在 $\mathcal{F}$ 中，直接替换会撞车导致 $|\mathcal{F}|$ 变小。为**严格保持集合族大小**，规定只有当替换结果尚未在 $\mathcal{F}$ 中时才执行替换，否则把 $A$ 留在原地：对每个 $A \in \mathcal{F}$，定义

$$
s_{ij}(A) := \begin{cases}
(A \setminus \{j\}) \cup \{i\}, & i \notin A,\ j \in A\text{ 且 }(A \setminus \{j\}) \cup \{i\} \notin \mathcal{F}, \\
A, & \text{其他情形},
\end{cases}
$$

并将集合族 $\mathcal{F}$ 的 **$(i, j)$-移位**定义为

$$
S_{ij}(\mathcal{F}) := \{s_{ij}(A) : A \in \mathcal{F}\}.
$$

**例 1.1**：取 $\mathcal{F} = \bigl\{\{2, 3, 4\},\ \{1, 3, 4\}\bigr\}$。
- 施加 $S_{12}$：把 $\{2, 3, 4\}$ 中的 $2$ 换成 $1$ 得 $\{1, 3, 4\}$，已在 $\mathcal{F}$ 中，故替换被阻止，$\{2, 3, 4\}$ 保留；$\{1, 3, 4\}$ 不含 $2$ 也不动。因此 $S_{12}(\mathcal{F}) = \mathcal{F}$。
- 施加 $S_{13}$：把 $\{2, 3, 4\}$ 中的 $3$ 换成 $1$ 得 $\{1, 2, 4\} \notin \mathcal{F}$，执行替换；$\{1, 3, 4\}$ 含 $1$ 不动。因此 $S_{13}(\mathcal{F}) = \bigl\{\{1, 2, 4\},\ \{1, 3, 4\}\bigr\}$。

**基本性质**：对任意 $1 \le i < j \le n$ 与 $\mathcal{F} \subseteq 2^{[n]}$，直接从定义可知：
1. **保持大小与层数**：$|s_{ij}(A)| = |A|$，$|S_{ij}(\mathcal{F})| = |\mathcal{F}|$（特别地，$\mathcal{F} \subseteq \binom{[n]}{k} \implies S_{ij}(\mathcal{F}) \subseteq \binom{[n]}{k}$）；
2. **幂等性**：$S_{ij}(S_{ij}(\mathcal{F})) = S_{ij}(\mathcal{F})$；
3. **权重严格下降与有限步终止**：定义集合权重 $\operatorname{wt}(A) := \sum_{a \in A} a$ 及集合族总权重 $\operatorname{wt}(\mathcal{F}) := \sum_{A \in \mathcal{F}} \operatorname{wt}(A)$。只要 $S_{ij}(\mathcal{F}) \ne \mathcal{F}$，至少有一个集合的 $j$ 被换成了更小的 $i$，总权重严格减少（至少减 $j - i \ge 1$）。由于总权重是正整数，反复对各种 $i < j$ 施行 $S_{ij}$ 必在有限步后终止。

**定义 1.2（左压缩族）**：若对所有 $1 \le i < j \le n$ 均有 $S_{ij}(\mathcal{F}) = \mathcal{F}$，则称 $\mathcal{F}$ 是**左压缩的（left-compressed / shifted）**。等价地说：只要 $A \in \mathcal{F}$、$j \in A$ 且 $i < j$（$i \notin A$），就必有 $(A \setminus \{j\}) \cup \{i\} \in \mathcal{F}$。

### 1.2 移位保持 $t$-相交性（含 HW4 习题 2(i)）

回忆对映射 $f$ 和性质 $P$，称 $f$ **保持（preserve）** $P$，若 $P(x) \implies P(f(x))$；称 $f$ **反射（reflect）** $P$，若 $P(f(x)) \implies P(x)$。称 $\mathcal{F} \subseteq 2^{[n]}$ 为 **$t$-相交族（$t$-intersecting）**，若对任意 $A, B \in \mathcal{F}$ 均有 $|A \cap B| \ge t$（$t = 1$ 即普通相交族）。

> **命题 1.3（HW4 Problem 2(i)）**：若 $\mathcal{F} \subseteq 2^{[n]}$ 是 $t$-相交族，则对任意 $1 \le i < j \le n$，$S_{ij}(\mathcal{F})$ 仍是 $t$-相交族。

*证明*：反设存在 $A, B \in \mathcal{F}$ 使 $|s_{ij}(A) \cap s_{ij}(B)| < t \le |A \cap B|$。

观察 $A, B$ 是否发生移位：若两者都未移位，交集不变；若两者都移位（均把 $j$ 换成 $i$），则交集中的 $j$ 同步变成 $i$，交集大小依然不变。因此必恰有一个移位、一个未移位。不妨设 $s_{ij}(A) = A$，而 $s_{ij}(B) = (B \setminus \{j\}) \cup \{i\} \ne B$（故 $j \in B,\ i \notin B$）。

要使交集大小在把 $B$ 中的 $j$ 换成 $i$ 后严格变小，交集必须失去 $j$ 且没有得到 $i$，这迫使 $j \in A$ 且 $i \notin A$。既然 $j \in A$ 且 $i \notin A$，$A$ 却未被移位，按 $S_{ij}(\mathcal{F})$ 的定义唯一可能是 $A' := (A \setminus \{j\}) \cup \{i\}$ 已经属于 $\mathcal{F}$。但此时因 $i \notin B$ 且 $i \notin A$，有

$$
A' \cap B = (A \cap B) \setminus \{j\} = A \cap s_{ij}(B),
$$

故 $|A' \cap B| = |s_{ij}(A) \cap s_{ij}(B)| < t$，与 $A', B \in \mathcal{F}$ 满足 $t$-相交矛盾。$\square$

### 1.3 用移位法证明 EKR 上界与左压缩唯一性

有了命题 1.3（取 $t = 1$），求相交族 $\mathcal{F} \subseteq \binom{[n]}{k}$（$n \ge 2k$）的最大规模时，不妨先反复移位，直接假设 **$\mathcal{F}$ 是左压缩的**。

怎么利用左压缩做归纳？按最大编号元素 $n$ 把 $\mathcal{F}$ 劈成不含 $n$ 和含 $n$ 两半：

$$
\mathcal{H} := \mathcal{F}_{\bar n} = \{A \in \mathcal{F} : n \notin A\} \subseteq \binom{[n - 1]}{k}, \qquad
\mathcal{G} := \mathcal{F}_n|_{[n - 1]} = \{A \setminus \{n\} : n \in A \in \mathcal{F}\} \subseteq \binom{[n - 1]}{k - 1}.
$$

显然 $|\mathcal{F}| = |\mathcal{H}| + |\mathcal{G}|$，且 $\mathcal{H}$ 作为 $\mathcal{F}$ 的子族自动是相交族。对一般相交族，$\mathcal{G}$ 去掉公共元素 $n$ 后未必再相交（可能出现 $A' \cap B' = \varnothing$ 而原集合仅交于 $n$）——**这正是左压缩发挥威力的地方**：

**断言**：当 $n > 2k$ 且 $\mathcal{F} \subseteq \binom{[n]}{k}$ 是左压缩相交族时，$\mathcal{G}$ 也是相交族。

*证明*：反设存在不交的 $A', B' \in \mathcal{G}$，即 $A := A' \cup \{n\}$ 与 $B := B' \cup \{n\}$ 均属于 $\mathcal{F}$ 且 $A \cap B = \{n\}$。此时 $|A' \cup B'| = 2(k - 1) = 2k - 2 < n - 1$，因此在 $[n - 1]$ 中必存在元素 $x \notin A' \cup B'$。由于 $\mathcal{F}$ 左压缩且 $x < n$，将 $A$ 中的 $n$ 换为 $x$ 所得的集合 $C := (A \setminus \{n\}) \cup \{x\} = A' \cup \{x\}$ 也必属于 $\mathcal{F}$。但 $C \cap B = (A' \cup \{x\}) \cap (B' \cup \{n\}) = \varnothing$，与 $\mathcal{F}$ 相交矛盾。$\square$

**EKR 上界的归纳证明（$n \ge 2k$）**：对 $(n, k)$ 施归纳。基例 $k = 1$ 平凡；边界 $n = 2k$ 由互补配对 $\{A, \overline{A}\}$ 立得 $|\mathcal{F}| \le \frac{1}{2}\binom{2k}{k} = \binom{2k - 1}{k - 1}$。当 $n > 2k$ 且 $k \ge 2$ 时，先将 $\mathcal{F}$ 左压缩，按上文劈成 $\mathcal{H} \subseteq \binom{[n-1]}{k}$ 与 $\mathcal{G} \subseteq \binom{[n-1]}{k-1}$。由于 $n - 1 \ge 2k$ 且 $n - 1 > 2(k - 1)$，两半都落在归纳假设范围内，故

$$
|\mathcal{F}| = |\mathcal{H}| + |\mathcal{G}| \le \binom{n - 2}{k - 1} + \binom{n - 2}{k - 2} = \binom{n - 1}{k - 1}. \quad \square
$$

**左压缩极值族的唯一性（$n > 2k$）**：若左压缩相交族 $\mathcal{F} \subseteq \binom{[n]}{k}$ 达到等号 $|\mathcal{F}| = \binom{n - 1}{k - 1}$，则上述归纳中两半都必须取等号，特别地 $\mathcal{G} \subseteq \binom{[n - 1]}{k - 1}$ 是左压缩极值相交族。

- 当 $k = 1$ 时，$\mathcal{F} = \{\{1\}\} = \mathrm{Star}_1$ 平凡；
- 当 $k \ge 2$ 时，注意到 $n - 1 > 2(k - 1)$，由归纳假设 $\mathcal{G}$ 是星形族；又因 $\mathcal{G}$ 左压缩，其中心只能是最小元素 $1$，即 $\mathcal{G} = \bigl\{A' \in \binom{[n - 1]}{k - 1} : 1 \in A'\bigr\}$。

由此立刻推出**每个 $A \in \mathcal{H}$ 也必含 $1$**：反设存在 $A \in \mathcal{H}$ 满足 $1 \notin A$（当然也 $n \notin A$）。因为 $|\overline{A}| = n - k > k$ 且 $1, n \in \overline{A}$，可在 $\overline{A}$ 中挑出一个同时含 $1$ 和 $n$ 的 $k$-子集 $B$。那么 $B \setminus \{n\} \in \binom{[n - 1]}{k - 1}$ 且含 $1$，故 $B \setminus \{n\} \in \mathcal{G}$，即 $B \in \mathcal{F}$；然而 $A \cap B = \varnothing$，矛盾！

既然 $\mathcal{F}_n$ 与 $\mathcal{H} = \mathcal{F}_{\bar n}$ 中的每个集合都包含 $1$，左压缩极值相交族只能是 $\mathrm{Star}_1$。$\square$

### 1.4 逆推唯一性：移位保持并反射 $t$-星（含 HW4 习题 2(ii)）

上节证明了“把极值相交族 $\mathcal{F}$ 一路移位成左压缩族 $\mathcal{F}^*$ 后，$\mathcal{F}^*$ 必为 $\mathrm{Star}_1$”。要断定**原本未移位的 $\mathcal{F}$ 本身就是某个星形族**，只需证明单步移位 $S_{ij}$ 反射星形族性质（即 $S_{ij}(\mathcal{F})$ 是星形族 $\implies \mathcal{F}$ 是星形族），再沿移位序列一步步逆推回去。

下面直接把该结论升级到一般 **$t$-星**：对 $T \in \binom{[n]}{t}$（$1 \le t \le k$），定义 $\binom{[n]}{k}$ 中的 $t$-星为 $\mathrm{Star}_T := \bigl\{A \in \binom{[n]}{k} : T \subseteq A\bigr\}$。证明的核心工具是 Kneser 图的连通性，我们先用 3 行话补全它。

**引理 1.4（Kneser 图的连通性）**：当 $n > 2k$（$k \ge 1$）时，Kneser 图 $K(n, k)$ 是连通图。

*证明*：只需证任意两个只差一个元素的 $k$-子集 $A, A'$（$|A \cap A'| = k - 1$）在 $K(n, k)$ 中连通（之后逐个替换元素即可连到任意顶点）。此时 $|A \cup A'| = k + 1$，因为 $n \ge 2k + 1$，余下元素个数 $n - k - 1 \ge k$，故存在 $k$-子集 $B \subseteq [n] \setminus (A \cup A')$ 同时与 $A, A'$ 不交，从而 $A \sim B \sim A'$ 是 $K(n, k)$ 中一条长为 $2$ 的路径。$\square$

> **命题 1.5（§10.2 命题 10.7 推广 / HW4 Problem 2(ii)）**：设 $n > 2k$ 且 $1 \le t \le k$。对任意 $t$-相交族 $\mathcal{F} \subseteq \binom{[n]}{k}$ 和任意 $1 \le i < j \le n$，
> $$
> S_{ij}(\mathcal{F})\text{ 是 }t\text{-星} \quad \Longleftrightarrow \quad \mathcal{F}\text{ 是 }t\text{-星}.
> $$
> （特别地，取 $t = 1$ 并沿移位序列从 $\mathrm{Star}_1$ 逆推，即完成移位法对 EKR 唯一性的全部证明。）

*证明*：**（$\Leftarrow$ 保持 $t$-星）** 设 $\mathcal{F} = \mathrm{Star}_T$。直接核对 $S_{ij}$ 的作用：
- 若 $j \notin T$ 或 $i \in T$，则对任意 $A \in \mathrm{Star}_T$，把 $j$ 换成 $i$（若可行）不会破坏 $T \subseteq A$，故 $(A \setminus \{j\}) \cup \{i\}$ 已在 $\mathrm{Star}_T$ 中，从而 $S_{ij}(\mathrm{Star}_T) = \mathrm{Star}_T$；
- 若 $j \in T$ 且 $i \notin T$，记 $T' := (T \setminus \{j\}) \cup \{i\}$。对 $A \in \mathrm{Star}_T$，若 $i \in A$ 则不动（已含 $T'$）；若 $i \notin A$ 则 $(A \setminus \{j\}) \cup \{i\}$ 不含 $j$ 故不在 $\mathrm{Star}_T$ 中，必然被替换为含 $T'$ 的集合。因此 $S_{ij}(\mathrm{Star}_T) = \mathrm{Star}_{T'}$。

**（$\Rightarrow$ 反射 $t$-星）** 设 $\mathcal{F} \subseteq \binom{[n]}{k}$ 是 $t$-相交族，且 $S_{ij}(\mathcal{F}) = \mathrm{Star}_T$（$T \in \binom{[n]}{t}$）。若 $t = k$，则 $|\mathcal{F}| = |\mathrm{Star}_T| = 1$，单集合族平凡是 $k$-星，以下设 $t < k$。按 $T$ 与 $\{i, j\}$ 的交集分三种情形：

**情形 1：$i \notin T$。** 首先排除 $j \in T$：若 $j \in T$ 且 $i \notin T$，由 $n > 2k > k$ 可取一个含 $T$ 不含 $i$ 的集合 $A \in \mathrm{Star}_T = S_{ij}(\mathcal{F})$。既然含 $j$ 不含 $i$ 的 $A$ 留在 $S_{ij}(\mathcal{F})$ 中未移位，$(A \setminus \{j\}) \cup \{i\}$ 必已在 $\mathcal{F}$ 中、从而也在 $S_{ij}(\mathcal{F}) = \mathrm{Star}_T$ 中，与 $j \in T$ 矛盾。

因此必有 $T \cap \{i, j\} = \varnothing$。因为 $S_{ij}$ 不改动 $\{i, j\}$ 以外的元素，对每个 $A \in \mathcal{F}$ 都有 $T \subseteq s_{ij}(A) \iff T \subseteq A$，于是 $\mathcal{F} \subseteq \mathrm{Star}_T$，由大小相等得 $\mathcal{F} = \mathrm{Star}_T$。

**情形 2：$i \in T$ 且 $j \in T$。** 此时 $S_{ij}(\mathcal{F}) = \mathrm{Star}_T$ 中每个集合都同时包含 $i$ 和 $j$。而移位操作只要执行替换就会删掉 $j$，绝不可能把原本不同时含 $i, j$ 的集合变成同时含 $i, j$；其余元素 $T \setminus \{i, j\}$ 也不受 $S_{ij}$ 影响。故每个 $A \in \mathcal{F}$ 本来就包含 $T$，由大小相等得 $\mathcal{F} = \mathrm{Star}_T$。

**情形 3：$i \in T$ 且 $j \notin T$（核心情形）。** 记 $T_0 := T \setminus \{i\}$（大小为 $t - 1$）与余集 $X := [n] \setminus (T_0 \cup \{i, j\})$（大小为 $n - t - 1$）。由于 $S_{ij}(\mathcal{F}) = \mathrm{Star}_T$ 中每个集合都含 $T_0$ 且含 $i$，原族 $\mathcal{F}$ 中每个集合必含 $T_0$，且对 $\{i, j\}$ 只能出现三种情况：**同时含 $i, j$**、**只含 $i$ 不含 $j$**、**只含 $j$ 不含 $i$**。

按这三种情况将 $\mathcal{F}$ 分类，把每个集合去掉 $T_0$ 以及所含的 $i, j$ 后留在余集 $X$ 中的部分分别记作：
- $\mathcal{A}_{ij} := \{A \cap X : A \in \mathcal{F},\ i, j \in A\} \subseteq \binom{X}{k - t - 1}$（同时含 $i, j$）；
- $\mathcal{A}_i := \{A \cap X : A \in \mathcal{F},\ i \in A,\ j \notin A\} \subseteq \binom{X}{k - t}$（只含 $i$）；
- $\mathcal{A}_j := \{A \cap X : A \in \mathcal{F},\ i \notin A,\ j \in A\} \subseteq \binom{X}{k - t}$（只含 $j$）。

显然 $|\mathcal{F}| = |\mathcal{A}_{ij}| + |\mathcal{A}_i| + |\mathcal{A}_j|$。下面在 Kneser 图 $K(X, k - t)$ 中观察顶点子集 $\mathcal{A}_i$ 与 $\mathcal{A}_j$：
1. **$\mathcal{A}_i \cap \mathcal{A}_j = \varnothing$**：反设存在 $A \in \mathcal{A}_i \cap \mathcal{A}_j$，则 $U := T_0 \cup \{i\} \cup A$ 与 $V := T_0 \cup \{j\} \cup A$ 同时属于 $\mathcal{F}$。因 $(V \setminus \{j\}) \cup \{i\} = U \in \mathcal{F}$，$V$ 移位受阻而留在 $S_{ij}(\mathcal{F}) = \mathrm{Star}_T$ 中，与 $i \notin V$ 矛盾。
2. **$\mathcal{A}_i \sqcup \mathcal{A}_j = \binom{X}{k - t}$**：由于 $|\mathcal{A}_{ij}| \le \binom{n - t - 1}{k - t - 1}$ 且 $|\mathcal{A}_i| + |\mathcal{A}_j| \le \binom{n - t - 1}{k - t}$，两者之和恰好等于 $|\mathcal{F}| = |\mathrm{Star}_T| = \binom{n - t}{k - t}$，故两处上界均取等号，即 $\mathcal{A}_{ij} = \binom{X}{k - t - 1}$ 且 $\mathcal{A}_i \sqcup \mathcal{A}_j = \binom{X}{k - t}$。
3. **$\mathcal{A}_i$ 与 $\mathcal{A}_j$ 之间在 $K(X, k - t)$ 中无边**：对任意 $A \in \mathcal{A}_i,\ B \in \mathcal{A}_j$，由 $\mathcal{F}$ 的 $t$-相交性有
   $$
   t \le |(T_0 \cup \{i\} \cup A) \cap (T_0 \cup \{j\} \cup B)| = (t - 1) + |A \cap B| \implies A \cap B \ne \varnothing.
   $$

检验 Kneser 图 $K(X, k - t) \cong K(n - t - 1, k - t)$ 的连通条件：由 $n > 2k$ 与 $t \ge 1$，有

$$
(n - t - 1) - 2(k - t) = (n - 2k) + (t - 1) \ge 1 > 0.
$$

由引理 1.4，图 $K(X, k - t)$ 连通。既然 $(\mathcal{A}_i, \mathcal{A}_j)$ 将连通图的顶点划分为两块且块间无边，必有其一为空：若 $\mathcal{A}_j = \varnothing$，则 $\mathcal{F} = \mathrm{Star}_{T_0 \cup \{i\}} = \mathrm{Star}_T$；若 $\mathcal{A}_i = \varnothing$，则 $\mathcal{F} = \mathrm{Star}_{T_0 \cup \{j\}}$。无论哪种情形，$\mathcal{F}$ 都是 $t$-星。$\square$

---

## 2. 布尔格上的序、初始段与下影

移位法把大元素不断替换成小元素。如果把这种“往小编号聚拢”的思想用到极致，会自然引出布尔格上的**离散等周问题**：固定 $k$-子集族的大小 $|\mathcal{F}| = m$，如何选取这 $m$ 个集合，使得删去一个元素后得到的 $(k - 1)$-子集（即**下影** $\partial\mathcal{F}$）数量最少？

直觉很明确：要让不同 $k$-子集尽量共享同一个 $(k - 1)$-子集，就应该把这 $m$ 个集合尽可能**塞进最小的一批元素 $[a]$ 里**——优先用完 $[a]$ 的所有 $k$-子集，不够再启用 $a + 1$。这正是 **colex 序**的几何来源。

### 2.1 三种全序与移位偏序（含 HW4 习题 3）

**定义 2.1（$2^{[n]}$ 上的三种全序）**：对 $A, B \subseteq [n]$，约定 $\max \varnothing := -\infty$，$\min \varnothing := +\infty$：
- **余字典序（colexicographic order，colex）**：$A \le_{\mathrm{colex}} B \iff \max(A \setminus B) \le \max(B \setminus A)$（谁的**最大差异元素**更小，谁排在前面）；
- **反字典序（reverse lexicographic order，记作 lex'）**：$A \le_{\mathrm{lex}'} B \iff \min(A \setminus B) \le \min(B \setminus A)$（谁的**最小差异元素**更小，谁排在前面）；
- **字典序（lexicographic order，lex）**：将每个子集 $A = \{a_1 < \cdots < a_r\}$ 写成递增序列 $a_1 a_2 \cdots a_r$ 按字典序比较——即 $A \le_{\mathrm{lex}} B$ 当且仅当 **$A$ 是 $B$ 的前缀**（$A \subseteq B$ 且 $\max A < \min(B \setminus A)$），或在第一个不同位置上有 $a_t < b_t$（等价地，要么 $A$ 是 $B$ 的前缀，要么 $B$ 不是 $A$ 的前缀且 $A \le_{\mathrm{lex}'} B$）。

**命题 2.2**：$\le_{\mathrm{colex}}$、$\le_{\mathrm{lex}'}$、$\le_{\mathrm{lex}}$ 都是 $2^{[n]}$ 上的全序。

*证明*：分别构造到已知全序集的保序单射即可：
- **colex**：$A \mapsto \sum_{i \in A} 2^i \in (\mathbb{N}, \le)$（比较二进制最高不同位，正是 $\max(A \triangle B)$）；
- **lex'**：$A \mapsto \sum_{i \in A} (-2^{-i}) \in (\mathbb{R}, \le)$（比较二进制最低不同位，谁含更小的元素谁多扣一个更大的 $2^{-i}$，排在更前面）；
- **lex**：将 $A = \{a_1 < \cdots < a_r\}$ 映到元组 $(a_1, \dots, a_r, 0, \dots, 0) \in (\mathbb{N}^n, \le_{\mathrm{lex}})$（前段全同则短者在前，即 $A$ 是 $B$ 的前缀；否则比第一个不同坐标，恰好等价于 $\min(A \setminus B) < \min(B \setminus A)$）。$\square$

**例 2.3**：在 $2^{[4]}$ 上（将 $\{1, 2\}$ 简记为 $12$，标出 $\binom{[4]}{2}$ 层感受相对次序）：
- **colex**：$\varnothing < 1 < 2 < \mathbf{12} < 3 < \mathbf{13} < \mathbf{23} < 123 < 4 < \mathbf{14} < \mathbf{24} < 124 < \mathbf{34} < 134 < 234 < 1234$（先排完 $[3]$ 的子集，再引入 $4$）；
- **lex'**：$1234 < 123 < 124 < \mathbf{12} < 134 < \mathbf{13} < \mathbf{14} < 1 < 234 < \mathbf{23} < \mathbf{24} < 2 < \mathbf{34} < 3 < 4 < \varnothing$；
- **lex**：$\varnothing < 1 < \mathbf{12} < 123 < 1234 < 124 < \mathbf{13} < 134 < \mathbf{14} < 2 < \mathbf{23} < 234 < \mathbf{24} < 3 < \mathbf{34} < 4$。

注意，限制在**单独一层 $\binom{[n]}{k}$** 上时，任意不同集合互不包含，因此 $\le_{\mathrm{lex}'}$ 与 $\le_{\mathrm{lex}}$ 完全重合。此外，同层上还有两个后文证明 Hilton 定理时极其关键的序同构：

**命题 2.4（层上的翻转与补集同构）**：在固定层 $\binom{[n]}{k}$ 上，
1. **编号翻转** $A \mapsto A^{\mathrm{co}} := \{n + 1 - i : i \in A\}$ 给出同构 $\bigl(\binom{[n]}{k}, \le_{\mathrm{colex}}\bigr) \simeq \bigl(\binom{[n]}{k}, \ge_{\mathrm{lex}}\bigr)$；
2. **取补集** $A \mapsto \overline{A} := [n] \setminus A$ 给出同构 $\bigl(\binom{[n]}{k}, \ge_{\mathrm{lex}}\bigr) \simeq \bigl(\binom{[n]}{n - k}, \le_{\mathrm{lex}}\bigr)$。

*证明*：(1) 最大元素翻转后变成最小元素，故 $\max(A \setminus B) < \max(B \setminus A) \iff \min(A^{\mathrm{co}} \setminus B^{\mathrm{co}}) > \min(B^{\mathrm{co}} \setminus A^{\mathrm{co}})$。(2) 注意 $\overline{A} \setminus \overline{B} = B \setminus A$，故 $\min(\overline{A} \setminus \overline{B}) < \min(\overline{B} \setminus \overline{A}) \iff \min(B \setminus A) < \min(A \setminus B) \iff B <_{\mathrm{lex}} A$。$\square$

现在把这些全序与第一节的移位操作 $S_{ij}$ 精确对接起来：

**定义 2.5（移位偏序）**：对 $A = \{a_1 < \cdots < a_k\}$ 与 $B = \{b_1 < \cdots < b_k\} \in \binom{[n]}{k}$，定义

$$
A \le_{\mathrm{shift}} B \quad \Longleftrightarrow \quad a_r \le b_r\quad (\forall\, 1 \le r \le k).
$$

**命题 2.6**：$A \le_{\mathrm{shift}} B$ 当且仅当 $A$ 可以由 $B$ 经过一列“把大元素 $j$ 换成更小元素 $i$”（$i < j,\ i \notin B$）的单步替换逐步得到。

*证明*：（$\Leftarrow$）单步把 $B$ 中的 $j$ 换成更小的 $i$，重排递增序列后每位坐标都不增，故所得集合 $\le_{\mathrm{shift}} B$。（$\Rightarrow$）若 $A \le_{\mathrm{shift}} B$ 且 $A \ne B$，取最小下标 $r$ 使 $a_r < b_r$，则 $a_r \notin B$（因为 $b_1 = a_1 < \cdots < b_{r-1} = a_{r-1} < a_r < b_r$），于是将 $b_r$ 换成 $a_r$ 使前 $r$ 位完全对齐，重复至多 $k$ 步即得 $A$。$\square$

**推论 2.7**：$\mathcal{F} \subseteq \binom{[n]}{k}$ 是左压缩族，当且仅当 $\mathcal{F}$ 在移位偏序 $\le_{\mathrm{shift}}$ 下**下闭**（即 $B \in \mathcal{F}$ 且 $A \le_{\mathrm{shift}} B \implies A \in \mathcal{F}$）。

在 $\binom{[4]}{2}$ 上，三种序的 Hasse 图对比如下（colex 与 lex 只在 $14$ 和 $23$ 的先后次序上分叉，而移位偏序中 $14$ 与 $23$ 正好不可比）：
- $\le_{\mathrm{shift}}$：$12 < 13 < \{14,\ 23\} < 24 < 34$；
- $\le_{\mathrm{colex}}$：$12 < 13 < 23 < 14 < 24 < 34$；
- $\le_{\mathrm{lex}}$：$12 < 13 < 14 < 23 < 24 < 34$。

一般地，colex 与 lex 都是移位偏序的**线性扩张**（这正是 HW4 Problem 3）：

> **命题 2.8（HW4 Problem 3）**：设 $A, B \in \binom{[n]}{k}$。若 $A \le_{\mathrm{shift}} B$，则同时有 (i) $A \le_{\mathrm{colex}} B$ 与 (ii) $A \le_{\mathrm{lex}} B$。

*证明*：设 $A = \{a_1 < \cdots < a_k\}$、$B = \{b_1 < \cdots < b_k\}$，且 $a_r \le b_r$（$\forall r$）。$A = B$ 时平凡，以下设 $A \ne B$。

(i) 取使 $a_r \ne b_r$ 的**最大**下标 $r$，则 $a_r < b_r$ 且对所有 $s > r$ 有 $a_s = b_s$。因 $a_r < b_r < b_{r+1} = a_{r+1}$，元素 $b_r$ 不属于 $A$，故 $b_r \in B \setminus A$；而 $B$ 中比 $b_r$ 大的元素全与 $A$ 重合，故 $\max(B \setminus A) = b_r$。另一方面，$A \setminus B$ 中任何元素都不超过 $a_r$，故 $\max(A \setminus B) \le a_r < b_r = \max(B \setminus A)$，即 $A <_{\mathrm{colex}} B$。

(ii) 取使 $a_r \ne b_r$ 的**最小**下标 $r$，则对所有 $s < r$ 有 $a_s = b_s$ 且 $a_r < b_r$。按递增元组 $(a_1, \dots, a_k)$ 与 $(b_1, \dots, b_k)$ 的字典序比较立得 $A <_{\mathrm{lex}} B$（等价地，$a_r = \min(A \setminus B) < b_r \le \min(B \setminus A)$）。$\square$

### 2.2 初始段 $\operatorname{Init}(m)$ 与 $k$-级联展开

对良序集 $(X, \le)$（任意非空子集有最小元；有限全序集自动是良序）和整数 $0 \le m \le |X|$，定义长度为 $m$ 的**初始段（initial segment）**为前 $m$ 个最小元素：

$$
\operatorname{Init}(X, \le, m) := \{x \in X : |\{y \in X : y < x\}| < m\}.
$$

对不交底集上的两个集合族 $\mathcal{F} \subseteq 2^X,\ \mathcal{G} \subseteq 2^Y$（$X \cap Y = \varnothing$），定义它们的**积**

$$
\mathcal{F} \boxtimes \mathcal{G} := \{A \cup B : A \in \mathcal{F},\ B \in \mathcal{G}\}.
$$

把初始段写成 $\boxtimes$ 分解，能一眼看穿它的内部结构：

**1. $(2^{[n]}, \le_{\mathrm{colex}})$ 的二进制分解**：对 $1 \le m \le 2^n$，取唯一整数 $a$ 使 $2^a \le m < 2^{a+1}$。在 colex 序下，$2^{[a]}$ 恰好构成前 $2^a$ 个集合；紧随其后、最大元素为 $a + 1$ 的集合，删去 $a + 1$ 后恰好按 colex 序排列，故有递归分解

$$
\operatorname{Init}(2^{[n]}, \le_{\mathrm{colex}}, m) = 2^{[a]} \sqcup \Bigl(\operatorname{Init}(2^{[a]}, \le_{\mathrm{colex}}, m - 2^a) \boxtimes \{\{a + 1\}\}\Bigr).
$$

反复展开对应 $m$ 的二进制表示 $m = 2^{a_\ell} + 2^{a_{\ell-1}} + \cdots + 2^{a_1}$（$a_\ell > \cdots > a_1 \ge 0$）：

$$
\operatorname{Init}(2^{[n]}, \le_{\mathrm{colex}}, m) = \bigsqcup_{i=1}^{\ell} \Bigl(2^{[a_i]} \boxtimes \bigl\{\{a_{i+1} + 1, \dots, a_\ell + 1\}\bigr\}\Bigr).
$$

（例如 $m = 14 = 2^3 + 2^2 + 2^1$ 时，$\operatorname{Init}(14) = 2^{[3]} \sqcup (2^{[2]} \boxtimes \{\{4\}\}) \sqcup (2^{[1]} \boxtimes \{\{3, 4\}\})$。）

**2. $\bigl(\binom{[n]}{k}, \le_{\mathrm{colex}}\bigr)$ 的 $k$-级联展开（$k$-cascade representation）**：对 $1 \le m \le \binom{n}{k}$，取唯一整数 $a_k \ge k$ 使 $\binom{a_k}{k} \le m < \binom{a_k + 1}{k}$。在 colex 序下，前 $\binom{a_k}{k}$ 个集合正是 $\binom{[a_k]}{k}$；余下 $m - \binom{a_k}{k}$ 个集合全部包含 $a_k + 1$，删去 $a_k + 1$ 后构成 $\binom{[a_k]}{k - 1}$ 中长度为 $m - \binom{a_k}{k}$ 的 colex 初始段：

$$
\operatorname{Init}\!\left(\binom{[n]}{k}, \le_{\mathrm{colex}}, m\right) = \binom{[a_k]}{k} \sqcup \left(\operatorname{Init}\!\left(\binom{[a_k]}{k - 1}, \le_{\mathrm{colex}}, m - \binom{a_k}{k}\right) \boxtimes \{\{a_k + 1\}\}\right).
$$

由于 $m - \binom{a_k}{k} < \binom{a_k + 1}{k} - \binom{a_k}{k} = \binom{a_k}{k - 1}$，下一步选出的 $a_{k - 1}$ 必然严格满足 $a_{k - 1} < a_k$。贪心反复展开，任意正整数 $m$ 都能**唯一**写成 **$k$-级联表示**

$$
m = \binom{a_k}{k} + \binom{a_{k - 1}}{k - 1} + \cdots + \binom{a_s}{s}, \qquad a_k > a_{k - 1} > \cdots > a_s \ge s \ge 1,
$$

相应的初始段精确分解为

$$
\operatorname{Init}\!\left(\binom{[n]}{k}, \le_{\mathrm{colex}}, m\right) = \bigsqcup_{j=s}^{k} \left(\binom{[a_j]}{j} \boxtimes \bigl\{\{a_{j+1} + 1, \dots, a_k + 1\}\bigr\}\right).
$$

（例如 $k = 3,\ m = 11 = \binom{5}{3} + \binom{2}{2}$，则 $\operatorname{Init}(11) = \binom{[5]}{3} \sqcup \bigl(\binom{[2]}{2} \boxtimes \{\{6\}\}\bigr) = \binom{[5]}{3} \cup \{\{1, 2, 6\}\}$。）

*(注：对 $\le_{\mathrm{lex}}$ 同样有对称的递归分解：在 $\binom{[n]}{k}$ 中，含最小元素 $\le a$ 的集合共有 $\binom{n}{k} - \binom{n - a}{k}$ 个，取 $a$ 使 $\binom{n}{k} - \binom{n - a}{k} \le m < \binom{n}{k} - \binom{n - a - 1}{k}$，则 $\operatorname{Init}\bigl(\binom{[n]}{k}, \le_{\mathrm{lex}}, m\bigr) = \bigl(\binom{[n]}{k} \setminus \binom{[a+1, n]}{k}\bigr) \sqcup \bigl(\{\{a + 1\}\} \boxtimes \operatorname{Init}(\binom{[a+2, n]}{k-1}, \le_{\mathrm{lex}}, m - \binom{n}{k} + \binom{n - a}{k})\bigr)$。)*

### 2.3 下影、上影与初始段下影的计算（含 HW4 习题 4）

**定义 2.9（下影与上影）**：对集合族 $\mathcal{F} \subseteq 2^{[n]}$，定义其**下影（lower shadow）**与**上影（upper shadow）**为

$$
\partial\mathcal{F} := \{A \setminus \{x\} : x \in A,\ A \in \mathcal{F}\}, \qquad
\nabla\mathcal{F} := \{A \cup \{x\} : x \in [n] \setminus A,\ A \in \mathcal{F}\}.
$$

对一致族 $\mathcal{F} \subseteq \binom{[n]}{k}$，有 $\partial\mathcal{F} \subseteq \binom{[n]}{k - 1}$、$\nabla\mathcal{F} \subseteq \binom{[n]}{k + 1}$。迭代 $d$ 次下影记作 $\partial^d\mathcal{F} = \{B \in \binom{[n]}{k - d} : \exists A \in \mathcal{F},\ B \subseteq A\}$。

**引理 2.10（下影的乘积法则）**：对不交底集上的集合族 $\mathcal{F} \subseteq 2^X,\ \mathcal{G} \subseteq 2^Y$（$X \cap Y = \varnothing$），从 $A \cup B$ 中删去一个元素要么删在 $A$ 里、要么删在 $B$ 里，故

$$
\partial(\mathcal{F} \boxtimes \mathcal{G}) = (\partial\mathcal{F} \boxtimes \mathcal{G}) \cup (\mathcal{F} \boxtimes \partial\mathcal{G}).
$$

（若 $\mathcal{F}, \mathcal{G}$ 均为一致族，则右边两项的集合在 $X$ 上的截集大小不同，自动是不交并 $\sqcup$。）

**计算 colex 初始段的下影**：直接把引理 2.10 代入递归分解！
- 对 $2^{[n]}$ 上 $m = \sum_{i=1}^{\ell} 2^{a_i}$：在递推 $\operatorname{Init}(m) = 2^{[a]} \sqcup (\mathcal{G} \boxtimes \{\{a + 1\}\})$ 中（$\mathcal{G} = \operatorname{Init}(2^{[a]}, \le_{\mathrm{colex}}, m - 2^a)$），由于 $|\mathcal{G}| = m - 2^a < 2^a$ 而 $[a]$ 是 $(2^{[a]}, \le_{\mathrm{colex}})$ 的最大元，故 $[a] \notin \mathcal{G}$，即 $\mathcal{G} \subseteq 2^{[a]} \setminus \{[a]\} = \partial(2^{[a]})$。因此乘积法则产生的 $\mathcal{G} \boxtimes \{\varnothing\} = \mathcal{G}$ 被第一项 $\partial(2^{[a]})$ 完全吸收，递归得
  $$
  \partial\operatorname{Init}(2^{[n]}, \le_{\mathrm{colex}}, m) = \bigsqcup_{i=1}^{\ell} \Bigl((2^{[a_i]} \setminus \{[a_i]\}) \boxtimes \bigl\{\{a_{i+1} + 1, \dots, a_\ell + 1\}\bigr\}\Bigr),
  $$
  大小为 $\sum_{i=1}^{\ell}(2^{a_i} - 1) = m - \ell$。
- 对 $\binom{[n]}{k}$ 上 $m = \sum_{j=s}^{k} \binom{a_j}{j}$：在递推 $\mathcal{F} = \binom{[a_k]}{k} \sqcup (\mathcal{G} \boxtimes \{\{a_k + 1\}\})$ 中（其中 $\mathcal{G} = \operatorname{Init}(\binom{[a_k]}{k - 1}, \le_{\mathrm{colex}}, m - \binom{a_k}{k})$），套用乘积法则得
  $$
  \partial\mathcal{F} = \binom{[a_k]}{k - 1} \cup \bigl(\partial\mathcal{G} \boxtimes \{\{a_k + 1\}\}\bigr) \cup \mathcal{G}.
  $$
  **关键吸收**：$\partial\{\{a_k + 1\}\} = \{\varnothing\}$ 并非空集，而是给出 $\mathcal{G} \boxtimes \{\varnothing\} = \mathcal{G}$；但因为 $\mathcal{G} \subseteq \binom{[a_k]}{k - 1}$，这一项**完全被第一项 $\binom{[a_k]}{k - 1}$ 吸收**！于是得到精确不交并
  $$
  \partial\mathcal{F} = \binom{[a_k]}{k - 1} \sqcup \bigl(\partial\mathcal{G} \boxtimes \{\{a_k + 1\}\}\bigr).
  $$

利用这个递归式，一方面立刻归结出**下影精确公式**（结合 $\partial\binom{[a]}{j} = \binom{[a]}{j - 1}$）：

$$
\left|\partial\operatorname{Init}\!\left(\binom{[n]}{k}, \le_{\mathrm{colex}}, m\right)\right| = \binom{a_k}{k - 1} + \binom{a_{k - 1}}{k - 2} + \cdots + \binom{a_s}{s - 1};
$$

另一方面，几行归纳就直接证出 **HW4 Problem 4**——初始段的下影依然是初始段！

> **命题 2.11（HW4 Problem 4）**：若 $\mathcal{F} \subseteq \binom{[n]}{k}$ 是 $\le_{\mathrm{colex}}$-初始段（即 $A \le_{\mathrm{colex}} B \in \mathcal{F} \implies A \in \mathcal{F}$），则 $\partial\mathcal{F}$ 是 $\binom{[n]}{k - 1}$ 中的 $\le_{\mathrm{colex}}$-初始段。

*证明*：对 $k \ge 1$ 施归纳（若 $\mathcal{F} = \varnothing$ 则 $\partial\mathcal{F} = \varnothing$ 平凡）。
- 基例 $k = 1$：非空 $\mathcal{F} \subseteq \binom{[n]}{1}$ 必有 $\partial\mathcal{F} = \{\varnothing\} = \operatorname{Init}(\binom{[n]}{0}, \le_{\mathrm{colex}}, 1)$，成立。
- 归纳步（$k \ge 2$）：记 $m = |\mathcal{F}| \ge 1$，取唯一整数 $a \ge k$ 使 $\binom{a}{k} \le m < \binom{a + 1}{k}$，按上文写出 $\mathcal{F} = \binom{[a]}{k} \sqcup (\mathcal{G} \boxtimes \{\{a + 1\}\})$，其中 $\mathcal{G} = \operatorname{Init}(\binom{[a]}{k - 1}, \le_{\mathrm{colex}}, m - \binom{a}{k})$。前面已证
  $$
  \partial\mathcal{F} = \binom{[a]}{k - 1} \sqcup \bigl(\partial\mathcal{G} \boxtimes \{\{a + 1\}\}\bigr).
  $$
  由归纳假设，$\partial\mathcal{G}$ 是 $\binom{[a]}{k - 2}$ 中的 $\le_{\mathrm{colex}}$-初始段。若 $\partial\mathcal{G} \subsetneq \binom{[a]}{k - 2}$，则上式恰好是 $\binom{[n]}{k - 1}$ 中所有 $[a]$ 的 $(k-1)$-子集拼上最大元为 $a + 1$ 的一段前缀，正是 $\le_{\mathrm{colex}}$-初始段；若 $\partial\mathcal{G} = \binom{[a]}{k - 2}$，则 $\binom{[a]}{k - 1} \sqcup (\binom{[a]}{k - 2} \boxtimes \{\{a + 1\}\}) = \binom{[a + 1]}{k - 1}$，依然是 $\le_{\mathrm{colex}}$-初始段。$\square$

*(注：若从完整级联式直接观察，$s \ge 2$ 时 $\sum_{j=s}^k \binom{a_j}{j - 1}$ 本身已是合法的 $(k-1)$-级联表示；而 $s = 1$ 时尾项 $\binom{[a_1]}{0} \boxtimes \{\{a_2 + 1, \dots, a_k + 1\}\}$ 恰是单点集 $\{\{a_2 + 1, \dots, a_k + 1\}\}$，与前一项 $\binom{[a_2]}{1} \boxtimes \{\{a_3 + 1, \dots, a_k + 1\}\}$ 合并成 $\binom{[a_2 + 1]}{1} \boxtimes \{\{a_3 + 1, \dots, a_k + 1\}\}$ 并顺次向上进位，上述归纳一步就统一处理了所有进位情形。)*

---

## 3. Kruskal–Katona 定理与 Lovász 连续版

现在正式证明布尔格离散等周问题的核心定理：**在所有大小为 $m$ 的 $k$-子集族中，colex 初始段的下影最小**。

### 3.1 移位不增大下影

与 §1.2 中“移位保持相交性”完全平行，移位法能证明 Kruskal–Katona，根基在于下面这条引理：

**引理 3.1**：对任意集合族 $\mathcal{F} \subseteq 2^{[n]}$ 和任意 $1 \le i < j \le n$，

$$
\partial S_{ij}(\mathcal{F}) \subseteq S_{ij}(\partial\mathcal{F}).
$$

特别地，$|\partial S_{ij}(\mathcal{F})| \le |S_{ij}(\partial\mathcal{F})| = |\partial\mathcal{F}|$，即移位不会增大下影。

*证明*：任取 $A \in \partial S_{ij}(\mathcal{F})$，则存在 $C \in S_{ij}(\mathcal{F})$ 与 $x \in C$ 使 $A = C \setminus \{x\}$。按 $A$ 与 $\{i, j\}$ 的交集分三种情形验证 $A \in S_{ij}(\partial\mathcal{F})$：

**情形 1：$|A \cap \{i, j\}| = 0$ 或 $2$。** 此时 $A$ 在移位中不动，只需证 $A \in \partial\mathcal{F}$。若 $C \in \mathcal{F}$ 则平凡；若 $C \notin \mathcal{F}$，则 $C$ 是由 $B := (C \setminus \{i\}) \cup \{j\} \in \mathcal{F}$ 移位而来（$i \in C,\ j \notin C$），因而只能 $i, j \notin A$ 且被删去的元素必为 $x = i$，于是 $A = C \setminus \{i\} = B \setminus \{j\} \in \partial\mathcal{F}$。

**情形 2：$i \in A$ 且 $j \notin A$。** 只要 $A$ 或 $A' := (A \setminus \{i\}) \cup \{j\}$ 中至少有一个属于 $\partial\mathcal{F}$，移位后就必有 $A \in S_{ij}(\partial\mathcal{F})$。若 $C \in \mathcal{F}$ 则直接 $A \in \partial\mathcal{F}$；若 $C \notin \mathcal{F}$，则 $B := (C \setminus \{i\}) \cup \{j\} \in \mathcal{F}$ 且由 $i \in A = C \setminus \{x\}$ 知 $x \ne i, j$，故 $A' = B \setminus \{x\} \in \partial\mathcal{F}$。

**情形 3：$i \notin A$ 且 $j \in A$。** 要使 $A$ 留在 $S_{ij}(\partial\mathcal{F})$ 中，需同时证 $A \in \partial\mathcal{F}$ 且 $A'' := (A \setminus \{j\}) \cup \{i\} \in \partial\mathcal{F}$（保证移位受阻）。因 $j \in A \subset C$，$C$ 不可能是移位新产生的集合，故必有 $C \in \mathcal{F}$，从而 $A \in \partial\mathcal{F}$。再看 $i$ 是否在 $C$ 中：若 $i \in C$，则被删去的必是 $x = i$，得 $A'' = C \setminus \{j\} \in \partial\mathcal{F}$；若 $i \notin C$，既然含 $j$ 不含 $i$ 的 $C$ 在 $S_{ij}(\mathcal{F})$ 中未移位，必有 $C' := (C \setminus \{j\}) \cup \{i\} \in \mathcal{F}$，且 $x \ne i, j$，故 $A'' = C' \setminus \{x\} \in \partial\mathcal{F}$。

综上，所有情形均有 $A \in S_{ij}(\partial\mathcal{F})$。$\square$

### 3.2 左压缩族按元素 $1$ 的拆分

由引理 3.1，要估计 $|\partial\mathcal{F}|$ 的下界，不妨反复移位并假设 $\mathcal{F} \subseteq \binom{[n]}{k}$ 是**左压缩族**。与 §1.3 中按最大元 $n$ 拆分不同，处理下影时按**最小元 $1$** 拆分最为顺手：

$$
\mathcal{G} := \mathcal{F}_1|_{[2, n]} = \{A \setminus \{1\} : 1 \in A \in \mathcal{F}\} \subseteq \binom{[2, n]}{k - 1}, \qquad
\mathcal{F}_{\bar 1} := \{A \in \mathcal{F} : 1 \notin A\} \subseteq \binom{[2, n]}{k}.
$$

左压缩条件立刻给出两条极其干净的结构恒等式：

**引理 3.2**：若 $\mathcal{F} \subseteq \binom{[n]}{k}$ 左压缩，则：
1. $\partial\mathcal{F}_{\bar 1} \subseteq \mathcal{G}$；
2. $\partial\mathcal{F} = \mathcal{G} \sqcup \bigl(\{\{1\}\} \boxtimes \partial\mathcal{G}\bigr)$，从而 $|\partial\mathcal{F}| = |\mathcal{G}| + |\partial\mathcal{G}|$。

*证明*：(1) 任取 $E \in \partial\mathcal{F}_{\bar 1}$，则存在 $j > 1$ 使 $E \cup \{j\} \in \mathcal{F}_{\bar 1} \subseteq \mathcal{F}$；由左压缩性把 $j$ 换成 $1$ 得 $E \cup \{1\} \in \mathcal{F}$，故 $E \in \mathcal{G}$。  
(2) 由 $\mathcal{F} = \bigl(\{\{1\}\} \boxtimes \mathcal{G}\bigr) \sqcup \mathcal{F}_{\bar 1}$ 和下影乘积法则，得 $\partial\mathcal{F} = \mathcal{G} \cup \partial\mathcal{F}_{\bar 1} \cup \bigl(\{\{1\}\} \boxtimes \partial\mathcal{G}\bigr)$；由 (1)，$\partial\mathcal{F}_{\bar 1}$ 被 $\mathcal{G}$ 吸收，且 $\mathcal{G}$ 不含 $1$ 而 $\{\{1\}\} \boxtimes \partial\mathcal{G}$ 含 $1$，故构成不交并。$\square$

### 3.3 Lovász 连续版（Frankl 移位证明）

精确的离散 Kruskal–Katona 定理带有 $k$-级联展开，在应用中常略显繁琐。Lovász（1979）给出了一个极好用的连续放松版：对任意实数 $x \ge k$，定义广义二项式系数

$$
\binom{x}{k} := \frac{x(x - 1)\cdots(x - k + 1)}{k!}.
$$

这是 $x$ 的 $k$ 次多项式，且在 $[k - 1, \infty)$ 上严格递增、值域为 $[0, \infty)$（故任何非负整数 $m$ 都能唯一写成 $\binom{x}{k}$ 的形式，其中 $x \ge k - 1$）；又多项式恒等式 $\binom{x}{k} = \binom{x - 1}{k} + \binom{x - 1}{k - 1}$ 对一切整数成立，故对一切实数 $x$ 恒成立。

**定理 3.3（Lovász 下影定理，1979）**：设 $\mathcal{F} \subseteq \binom{[n]}{k}$。若对实数 $x \ge k$ 有 $|\mathcal{F}| \ge \binom{x}{k}$，则

$$
|\partial\mathcal{F}| \ge \binom{x}{k - 1}.
$$

*(注：等号成立当且仅当 $x$ 为整数且 $\mathcal{F} \cong \binom{[x]}{k}$；反复应用可得 $|\partial^d \mathcal{F}| \ge \binom{x}{k - d}$。)*

*证明（Frankl，1984）*：对 $k$ 和 $|\mathcal{F}|$（或底集大小 $n$）施双归纳。基例 $k = 1$（非空族 $|\partial\mathcal{F}| = 1 = \binom{x}{0}$）与 $|\mathcal{F}| = 1$（$x = k$，单集合下影大小 $k = \binom{k}{k - 1}$）均平凡。

设 $k \ge 2$ 且 $|\mathcal{F}| \ge 2$（从而 $x > k$）。由移位不增大下影（引理 3.1）不妨假设 $\mathcal{F}$ 左压缩，按元素 $1$ 拆分为 $\mathcal{G}, \mathcal{F}_{\bar 1}$。我们断言必有 $|\mathcal{G}| \ge \binom{x - 1}{k - 1}$。

反设 $|\mathcal{G}| < \binom{x - 1}{k - 1}$，则

$$
|\mathcal{F}_{\bar 1}| = |\mathcal{F}| - |\mathcal{G}| > \binom{x}{k} - \binom{x - 1}{k - 1} = \binom{x - 1}{k}.
$$

同时因 $\partial\mathcal{F}_{\bar 1} \subseteq \mathcal{G}$ 保证 $\mathcal{G} \ne \varnothing$，有 $|\mathcal{F}_{\bar 1}| < |\mathcal{F}|$。按 $x - 1$ 与 $k$ 的大小分两种情况：
- 若 $x - 1 \ge k$，直接对 $\mathcal{F}_{\bar 1}$ 应用归纳假设即得 $|\partial\mathcal{F}_{\bar 1}| \ge \binom{x - 1}{k - 1} > |\mathcal{G}|$；
- 若 $k - 1 < x - 1 < k$，此时 $\binom{x - 1}{k} = \frac{(x - 1)(x - 2)\cdots(x - k)}{k!} > 0$，故 $|\mathcal{F}_{\bar 1}| \ge 1$；单一个 $k$-子集的阴影已有 $k$ 个元素，即 $|\partial\mathcal{F}_{\bar 1}| \ge k = \binom{k}{k - 1} > \binom{x - 1}{k - 1} > |\mathcal{G}|$。

两种情形都与引理 3.2(1) 的 $\partial\mathcal{F}_{\bar 1} \subseteq \mathcal{G}$ 矛盾！

既然 $|\mathcal{G}| \ge \binom{x - 1}{k - 1}$（且 $x - 1 \ge k - 1$），对 $\mathcal{G} \subseteq \binom{[2, n]}{k - 1}$ 应用归纳假设得 $|\partial\mathcal{G}| \ge \binom{x - 1}{k - 2}$。代入引理 3.2(2) 立得

$$
|\partial\mathcal{F}| = |\mathcal{G}| + |\partial\mathcal{G}| \ge \binom{x - 1}{k - 1} + \binom{x - 1}{k - 2} = \binom{x}{k - 1}. \quad \square
$$

### 3.4 精确 Kruskal–Katona 定理的 Frankl 移位证明（HW4 习题 5）

把上面几行论证里的实数 $\binom{x}{k}$ 换成离散的 $k$-级联展开，就能证明精确的离散 Kruskal–Katona 定理——唯一需要小心处理的是“分子减 $1$ 后可能出现 $\binom{t - 1}{t} = 0$ 的退化尾项”以及“$s = 1$ 时下影出现 $\binom{a_1 - 1}{0}$”两个边界细节。

> **定理 3.4（Kruskal–Katona 定理，1963/1968；HW4 Problem 5）**：设 $\mathcal{F} \subseteq \binom{[n]}{k}$ 的大小 $|\mathcal{F}| = m \ge 1$ 具有 $k$-级联表示
> $$
> m = \binom{a_k}{k} + \binom{a_{k - 1}}{k - 1} + \cdots + \binom{a_s}{s} \qquad (a_k > a_{k - 1} > \cdots > a_s \ge s \ge 1).
> $$
> 则
> $$
> |\partial\mathcal{F}| \ge \binom{a_k}{k - 1} + \binom{a_{k - 1}}{k - 2} + \cdots + \binom{a_s}{s - 1} = \left|\partial\operatorname{Init}\!\left(\binom{[n]}{k}, \le_{\mathrm{colex}}, m\right)\right|.
> $$

*(注：colex 初始段并不是唯一的极值族，例如 $\binom{[n]}{k}$ 上任意置换底集标号得到的同构族下影大小相同，且对某些 $m$ 还存在非同构极值族。)*

*证明（改造 Frankl 移位证明）*：对 $(k, m)$ 施双归纳。基例 $k = 1$（$m = \binom{m}{1}$，$|\partial\mathcal{F}| = 1 = \binom{m}{0}$）与 $m = 1$（$1 = \binom{k}{k}$，$|\partial\mathcal{F}| = k = \binom{k}{k - 1}$）均平凡。

设 $k \ge 2$ 且 $m \ge 2$。由移位不增大下影（引理 3.1）不妨设 $\mathcal{F}$ 左压缩，按元素 $1$ 拆分为 $\mathcal{G}, \mathcal{F}_{\bar 1}$，并由左压缩拆分性质（引理 3.2）知 $\partial\mathcal{F}_{\bar 1} \subseteq \mathcal{G}$ 且 $|\partial\mathcal{F}| = |\mathcal{G}| + |\partial\mathcal{G}|$（特别地 $\mathcal{G} \ne \varnothing$，故 $|\mathcal{F}_{\bar 1}| < m$）。

**第一步：证明核心下界**

$$
|\mathcal{G}| \ge \binom{a_k - 1}{k - 1} + \binom{a_{k - 1} - 1}{k - 2} + \cdots + \binom{a_s - 1}{s - 1}.
$$

反设上式不成立。由 $|\mathcal{F}_{\bar 1}| = m - |\mathcal{G}|$ 及帕斯卡恒等式 $\binom{a_j}{j} - \binom{a_j - 1}{j - 1} = \binom{a_j - 1}{j}$，得**严格不等式**

$$
|\mathcal{F}_{\bar 1}| > \binom{a_k - 1}{k} + \binom{a_{k - 1} - 1}{k - 1} + \cdots + \binom{a_s - 1}{s}.
$$

分两种情形观察右端是否为合法的 $k$-级联表示：
- **情形 A（无退化项，$a_s > s$）**：此时所有 $a_j - 1 \ge j$，右端本身就是合法的 $k$-级联表示。从 $\mathcal{F}_{\bar 1}$ 中任取一个大小恰好等于右端的子族 $\mathcal{F}'$（因其大小 $< m$），由关于 $m$ 的归纳假设即得 $|\mathcal{G}| \ge |\partial\mathcal{F}_{\bar 1}| \ge |\partial\mathcal{F}'| \ge \sum_{j=s}^k \binom{a_j - 1}{j - 1}$，矛盾。
- **情形 B（存在退化项，$a_j = j$）**：取满足 $a_t = t$ 的**最大**下标 $t \in \{s, \dots, k\}$。因 $a_k > \cdots > a_s \ge s$，必有 $a_j > j$（$j > t$）而 $a_j = j$（$s \le j \le t$）。于是严格不等式右端所有尾项 $\binom{t - 1}{t} = \cdots = \binom{s - 1}{s} = 0$ 全部消失！利用整数严格不等式“$> N \implies \ge N + 1$”，补上一个 $1 = \binom{t}{t}$ 得
  $$
  |\mathcal{F}_{\bar 1}| \ge \binom{a_k - 1}{k} + \cdots + \binom{a_{t + 1} - 1}{t + 1} + \binom{t}{t}.
  $$
  右端是合法的 $k$-级联表示（当 $t < k$ 时 $a_{t + 1} - 1 \ge t + 1 > t$；当 $t = k$ 时前段为空，右端即 $\binom{k}{k} = 1$）且不超过 $|\mathcal{F}_{\bar 1}| < m$。同样取等大小子族套归纳假设，得
  $$
  |\mathcal{G}| \ge |\partial\mathcal{F}_{\bar 1}| \ge \binom{a_k - 1}{k - 1} + \cdots + \binom{a_{t + 1} - 1}{t} + \binom{t}{t - 1}.
  $$
  而 $\binom{t}{t - 1} = t \ge t - s + 1 = \sum_{j=s}^{t} \binom{j - 1}{j - 1} = \sum_{j=s}^{t} \binom{a_j - 1}{j - 1}$（因为 $s \ge 1$ 且 $a_j = j$），故第一步下界依然成立，矛盾！

**第二步：对 $\mathcal{G}$ 套关于 $k - 1$ 的归纳完成证明。**
- 若 $s \ge 2$：第一步右端 $\sum_{j=s}^k \binom{a_j - 1}{j - 1}$ 满足 $a_s - 1 \ge s - 1 \ge 1$，是合法的 $(k - 1)$-级联表示。从 $\mathcal{G}$ 中取等大小子族套归纳假设得 $|\partial\mathcal{G}| \ge \sum_{j=s}^k \binom{a_j - 1}{j - 2}$；两式相加并由帕斯卡恒等式立得 $|\partial\mathcal{F}| = |\mathcal{G}| + |\partial\mathcal{G}| \ge \sum_{j=s}^k \binom{a_j}{j - 1}$。
- 若 $s = 1$：第一步右端最后一项为 $\binom{a_1 - 1}{0} = 1$。先舍去这一项，前段 $\sum_{j=2}^k \binom{a_j - 1}{j - 1}$ 是合法的 $(k - 1)$-级联表示（因 $a_2 > a_1 \ge 1$ 故 $a_2 - 1 \ge 1$），套归纳假设得 $|\partial\mathcal{G}| \ge \sum_{j=2}^k \binom{a_j - 1}{j - 2}$。再把第一步完整下界（含末尾的 $+1 = \binom{a_1}{0}$）与 $|\partial\mathcal{G}|$ 相加，同样得到 $|\partial\mathcal{F}| \ge \sum_{j=2}^k \binom{a_j}{j - 1} + \binom{a_1}{0}$。$\square$

---

## 4. 下影理论的四项经典应用

### 4.1 第五种视角看 EKR：补集的迭代下影

有了 Lovász 下影定理（定理 3.3），EKR 上界的证明缩短到只需 5 行，且完全解释了为什么 $n \ge 2k$ 时相交族不能超过 $\binom{n - 1}{k - 1}$：

**证明（Daykin，1974）**：设 $n \ge 2k$，$\mathcal{F} \subseteq \binom{[n]}{k}$ 为相交族，反设 $|\mathcal{F}| > \binom{n - 1}{k - 1}$。考虑补集族 $\overline{\mathcal{F}} := \{\overline{A} : A \in \mathcal{F}\} \subseteq \binom{[n]}{n - k}$，其大小满足 $|\overline{\mathcal{F}}| = |\mathcal{F}| > \binom{n - 1}{k - 1} = \binom{n - 1}{n - k}$。

对 $\overline{\mathcal{F}}$ 取 $(n - 2k)$ 次迭代下影，令 $\mathcal{G} := \partial^{n - 2k}(\overline{\mathcal{F}}) \subseteq \binom{[n]}{k}$。
1. **$\mathcal{F} \cap \mathcal{G} = \varnothing$**：若 $A \in \mathcal{F} \cap \mathcal{G}$，则 $A$ 被某个 $\overline{B} \in \overline{\mathcal{F}}$（$B \in \mathcal{F}$）包含，即 $A \subseteq \overline{B} \iff A \cap B = \varnothing$，与 $\mathcal{F}$ 相交矛盾。
2. **用 Lovász 下影定理估大 $|\mathcal{G}|$**：记 $|\overline{\mathcal{F}}| = \binom{x}{n - k}$，由 $|\overline{\mathcal{F}}| > \binom{n - 1}{n - k}$ 知实数 $x > n - 1$，迭代套用 Lovász 定理立得 $|\mathcal{G}| \ge \binom{x}{k} > \binom{n - 1}{k}$。

于是 $\binom{[n]}{k}$ 中两个不交子族大小之和 $|\mathcal{F}| + |\mathcal{G}| > \binom{n - 1}{k - 1} + \binom{n - 1}{k} = \binom{n}{k}$，矛盾！$\square$

### 4.2 Hilton 交叉相交定理

把上面“相交 $\iff$ 与补集迭代下影不交”的机制推广到不同层的两族 $\mathcal{F} \subseteq \binom{[n]}{a}$ 与 $\mathcal{G} \subseteq \binom{[n]}{b}$（$a + b \le n$，否则任意两集必交），立刻得到交叉相交族的极值归约定理：

**定理 4.1（Hilton，1976）**：设 $a + b \le n$，$\mathcal{F} \subseteq \binom{[n]}{a}$ 与 $\mathcal{G} \subseteq \binom{[n]}{b}$ 交叉相交。则它们在 $\le_{\mathrm{lex}}$ 下的同大小初始段

$$
\mathcal{F}_0 := \operatorname{Init}\!\left(\binom{[n]}{a}, \le_{\mathrm{lex}}, |\mathcal{F}|\right), \qquad
\mathcal{G}_0 := \operatorname{Init}\!\left(\binom{[n]}{b}, \le_{\mathrm{lex}}, |\mathcal{G}|\right)
$$

也交叉相交。

*证明*：关键等价刻画与 §4.1 完全相同：对任意 $A \in \mathcal{F},\ B \in \mathcal{G}$，$A \cap B \ne \varnothing \iff B \not\subseteq \overline{A}$，因此

$$
\mathcal{F}, \mathcal{G}\text{ 交叉相交} \quad \Longleftrightarrow \quad \partial^{n - a - b}(\overline{\mathcal{F}}) \cap \mathcal{G} = \varnothing.
$$

现在追踪 $\partial^{n - a - b}(\overline{\mathcal{F}_0})$ 在 $\bigl(\binom{[n]}{b}, \le_{\mathrm{lex}}\bigr)$ 中的位置和大小：
1. 由层上的补集同构（命题 2.4(2)），取补集把 $\le_{\mathrm{lex}}$-初始段 $\mathcal{F}_0$ 映成 $\binom{[n]}{n - a}$ 中的 $\le_{\mathrm{lex}}$-尾段（最大的 $|\mathcal{F}|$ 个集合）；
2. 再由编号翻转同构（命题 2.4(1)），翻转 $A \mapsto A^{\mathrm{co}}$（显然与下影 $\partial$ 交换）把该 $\le_{\mathrm{lex}}$-尾段映成 $\le_{\mathrm{colex}}$-初始段 $\operatorname{Init}\bigl(\binom{[n]}{n - a}, \le_{\mathrm{colex}}, |\mathcal{F}|\bigr)$；
3. 连续 $n - a - b$ 次应用命题 2.11（$\partial$ 保持 $\le_{\mathrm{colex}}$-初始段）与 Kruskal–Katona 定理（定理 3.4），既知 $\partial^{n - a - b}\bigl((\overline{\mathcal{F}_0})^{\mathrm{co}}\bigr)$ 仍是 $\binom{[n]}{b}$ 中的 $\le_{\mathrm{colex}}$-初始段，又知其大小最小：
   $$
   \bigl|\partial^{n - a - b}(\overline{\mathcal{F}_0})\bigr| = \bigl|\partial^{n - a - b}\bigl((\overline{\mathcal{F}_0})^{\mathrm{co}}\bigr)\bigr| \le \bigl|\partial^{n - a - b}(\overline{\mathcal{F}})\bigr|;
   $$
4. 再翻转回来，即知 **$\partial^{n - a - b}(\overline{\mathcal{F}_0})$ 是 $\bigl(\binom{[n]}{b}, \le_{\mathrm{lex}}\bigr)$ 的尾段**！

因为 $\mathcal{F}, \mathcal{G}$ 交叉相交，有 $\bigl|\partial^{n - a - b}(\overline{\mathcal{F}})\bigr| + |\mathcal{G}| \le \binom{n}{b}$，从而

$$
\bigl|\partial^{n - a - b}(\overline{\mathcal{F}_0})\bigr| + |\mathcal{G}_0| \le \binom{n}{b}.
$$

在全序集 $\bigl(\binom{[n]}{b}, \le_{\mathrm{lex}}\bigr)$ 中，一个初始段 $\mathcal{G}_0$（靠左端）与一个尾段 $\partial^{n - a - b}(\overline{\mathcal{F}_0})$（靠右端）的大小之和不超过全集 $\binom{n}{b}$，两者必然不交！由开头的等价刻画即知 $\mathcal{F}_0, \mathcal{G}_0$ 交叉相交。$\square$

### 4.3 Sperner 下影密度引理（Kruskal–Katona 的线性放松版）

Kruskal–Katona 给出非线性精确下界；如果只需要一个线性比例界，直接对相邻两层的包含关系双计数，几行就得到如下引理（它同时是下一节 Katona 定理和第三篇 Sperner 定理推移法的共同引擎）：

**引理 4.2（Sperner 下影密度引理，1928）**：对任意 $\mathcal{F} \subseteq \binom{[n]}{k}$（$k \ge 1$），下影在 $\binom{[n]}{k - 1}$ 中的密度不低于 $\mathcal{F}$ 在 $\binom{[n]}{k}$ 中的密度：

$$
\frac{|\partial\mathcal{F}|}{\binom{n}{k - 1}} \ge \frac{|\mathcal{F}|}{\binom{n}{k}}.
$$

反复应用立即得到迭代版本：对任意 $0 \le d \le k$，

$$
\frac{|\partial^d \mathcal{F}|}{\binom{n}{k - d}} \ge \frac{|\mathcal{F}|}{\binom{n}{k}}.
$$

*证明*：对包含对集合 $X := \{(A, B) : A \in \mathcal{F},\ B \in \partial\mathcal{F},\ B \subset A\}$ 双计数。每个 $A \in \mathcal{F}$ 恰有 $k$ 个 $(k - 1)$-子集，故 $|X| = k|\mathcal{F}|$；每个 $B \in \partial\mathcal{F}$ 至多能通过添入 $[n] \setminus B$ 中的元素扩充成 $n - k + 1$ 个 $k$-子集，故 $|X| \le (n - k + 1)|\partial\mathcal{F}|$。两式合并得

$$
\frac{|\partial\mathcal{F}|}{|\mathcal{F}|} \ge \frac{k}{n - k + 1} = \frac{\binom{n}{k - 1}}{\binom{n}{k}}. \quad \square
$$

### 4.4 Katona 相交族下影定理（Frankl 1987 证明）

观察 Sperner 下影密度引理（引理 4.2）：当 $n = 2k - 1$ 时，$\binom{2k - 1}{k - 1} = \binom{2k - 1}{k}$，因此**任意**子族 $\mathcal{F} \subseteq \binom{[2k - 1]}{k}$ 都有 $|\partial\mathcal{F}| \ge |\mathcal{F}|$。但当 $n \ge 2k$ 时，$\binom{n}{k - 1} < \binom{n}{k}$，一般子族的下影可以比自身小（例如 $\mathcal{F} = \binom{[n]}{k}$）；然而只要加上**相交**条件，下影依然不会小于原族！

**定理 4.3（Katona，1964）**：设 $n \ge 2k - 1$ 且 $\mathcal{F} \subseteq \binom{[n]}{k}$ 是相交族，则

$$
|\partial\mathcal{F}| \ge |\mathcal{F}|.
$$

*(注：等号成立当且仅当 $\mathcal{F} = \varnothing$ 或 $\mathcal{F} \cong \binom{[2k - 1]}{k}$。)*

*证明（Frankl，1987）*：由移位保持相交性（命题 1.3）与不增大下影（引理 3.1），不妨先移位并假设 $\mathcal{F}$ 左压缩。核心思想是把 $\mathcal{F}$ 按“在哪一个奇数前缀 $[2i + 1]$ 里达到过半密度”切分，使每一小块局部都落入 $\binom{[2i + 1]}{i + 1}$ 中，从而对每块直接套用 $n' = 2k' - 1$ 的 Sperner 下影密度引理！

**第一步（断言）**：对每个 $A \in \mathcal{F}$，存在整数 $0 \le i \le k - 1$ 使 $|A \cap [2i + 1]| \ge i + 1$。

*断言的证明*：反设存在 $A = \{a_1 < \cdots < a_k\} \in \mathcal{F}$ 对所有 $0 \le i \le k - 1$ 均有 $|A \cap [2i + 1]| \le i$。（特别地，取 $i = k - 1$ 得 $|A \cap [2k - 1]| \le k - 1 < k$，这立即说明 $n \ge 2k$。）由 $|A \cap [2i + 1]| \le i$ 可知 $A$ 的第 $i + 1$ 小元素必满足 $a_{i + 1} \ge 2i + 2$（$0 \le i \le k - 1$），即

$$
C := \{1, 3, \dots, 2k - 1\} \le_{\mathrm{shift}} B := \{2, 4, \dots, 2k\} \le_{\mathrm{shift}} A.
$$

因 $\mathcal{F}$ 左压缩（推论 2.7），$B$ 与 $C$ 都必属于 $\mathcal{F}$，却有 $B \cap C = \varnothing$，与相交性矛盾。

**第二步（按最大指标 $i$ 切分 $\mathcal{F}$）**：对每个 $A \in \mathcal{F}$，取使 $|A \cap [2i + 1]| \ge i + 1$ 成立的**最大**下标 $i \in \{0, \dots, k - 1\}$，据此将 $\mathcal{F}$ 划分为不交并 $\mathcal{F} = \bigsqcup_{i=0}^{k-1} \mathcal{F}^{(i)}$。

注意对每个 $A \in \mathcal{F}^{(i)}$ 必有精确等式 **$|A \cap [2i + 1]| = i + 1$**（若 $i = k - 1$ 则 $|A \cap [2k - 1]| \le |A| = k = i + 1$；若 $i < k - 1$，由 $i$ 的极大性有 $i + 1 \le |A \cap [2i + 1]| \le |A \cap [2i + 3]| \le i + 1$）。按集合在 $[2i + 2, n]$ 上的后缀 $T$ 给 $\mathcal{F}^{(i)}$ 分组：对每个后缀 $T \subseteq [2i + 2, n]$，定义对应的前缀族

$$
\mathcal{G}^{(i, T)} := \bigl\{A \cap [2i + 1] : A \in \mathcal{F}^{(i)},\ A \cap [2i + 2, n] = T\bigr\} \subseteq \binom{[2i + 1]}{i + 1},
$$

于是 $\mathcal{F}^{(i)} = \bigsqcup_{T} \bigl(\mathcal{G}^{(i, T)} \boxtimes \{T\}\bigr)$。

在底集 $[2i + 1]$ 上，$\binom{2i + 1}{i} = \binom{2i + 1}{i + 1}$，由 Sperner 下影密度引理（引理 4.2）立得 $|\partial\mathcal{G}^{(i, T)}| \ge |\mathcal{G}^{(i, T)}|$。

**第三步（验证各块下影两两不交）**：显然每个 $\partial\mathcal{G}^{(i, T)} \boxtimes \{T\}$ 都含于 $\partial\mathcal{F}$。断言不同对 $(i, T) \ne (j, S)$ 对应的 $\partial\mathcal{G}^{(i, T)} \boxtimes \{T\}$ 与 $\partial\mathcal{G}^{(j, S)} \boxtimes \{S\}$ 互不相交：
- 若 $i = j$ 且存在公共元素 $E$，则 $E$ 在 $[2i + 2, n]$ 上的截集同时等于 $T$ 与 $S$，故 $T = S$；
- 若 $i < j$ 且存在公共元素 $E$：一方面 $E \in \partial\mathcal{G}^{(j, S)} \boxtimes \{S\}$ 是从 $\mathcal{F}^{(j)}$ 中某集合在 $[2j + 1]$ 里删去 $1$ 个元素得到，故 $|E \cap [2j + 1]| = (j + 1) - 1 = j$；另一方面 $E$ 是从某 $A \in \mathcal{F}^{(i)}$ 在 $[2i + 1] \subset [2j + 1]$ 里删去 $1$ 个元素得到，而由 $i < j$ 的极大性有 $|A \cap [2j + 1]| \le j$，删去 $[2i + 1]$ 中一点后必有 $|E \cap [2j + 1]| = |A \cap [2j + 1]| - 1 \le j - 1 < j$，矛盾！

因此所有子块下影两两不交，求和立得

$$
|\partial\mathcal{F}| \ge \sum_{i, T} \bigl|\partial\mathcal{G}^{(i, T)} \boxtimes \{T\}\bigr| = \sum_{i, T} |\partial\mathcal{G}^{(i, T)}| \ge \sum_{i, T} |\mathcal{G}^{(i, T)}| = |\mathcal{F}|. \quad \square
$$

---

## 5. 从层内移位到全格下移位：VC 维数与 Sauer–Shelah–Perles 引理

前面的移位 $S_{ij}$ 始终把集合留在同一层 $\binom{[n]}{k}$ 内。如果在全幂集 $2^{[n]}$ 中考虑“不限定大小、限制投影复杂度”的问题，只需把“用 $i$ 换 $j$”改成更直接的**全格下移位（删去 $i$）**，同样的压缩思想就能几行证明学习理论与组合学中最著名的引理之一。

### 5.1 打散与 VC 维数

**定义 5.1（打散与 VC 维数）**：设 $\mathcal{F} \subseteq 2^{[n]}$。对子集 $X \subseteq [n]$，若 $\mathcal{F}$ 在 $X$ 上的迹覆盖 $X$ 的全部子集，即

$$
\mathcal{F}|_X := \{A \cap X : A \in \mathcal{F}\} = 2^X,
$$

则称 $X$ 被 $\mathcal{F}$ **打散（shattered）**。$\mathcal{F}$ 的 **Vapnik–Chervonenkis（VC）维数**定义为被 $\mathcal{F}$ 打散的子集的最大基数：

$$
\operatorname{VC\text{-}dim}(\mathcal{F}) := \max\{|X| : X \subseteq [n],\ \mathcal{F}|_X = 2^X\}.
$$

**命题 5.2（基本性质与相交族的 VC 维数）**：记 $\binom{[n]}{\le k} := \{A \subseteq [n] : |A| \le k\}$，$\binom{n}{< k} := \sum_{i=0}^{k-1} \binom{n}{i}$。
1. 若 $\mathcal{F} \subseteq \binom{[n]}{\le k}$，则 $\operatorname{VC\text{-}dim}(\mathcal{F}) \le k$（任意 $|X| > k$ 时，$X$ 本身不可能作为 $A \cap X$ 出现）。
2. 若 $\mathcal{F} \subseteq \binom{[n]}{\le k}$ 是**相交族**，则严格有 **$\operatorname{VC\text{-}dim}(\mathcal{F}) < k$**。
   *证明*：反设某个 $|X| = k$ 被 $\mathcal{F}$ 打散。因 $\varnothing \in \mathcal{F}|_X$，存在 $A \in \mathcal{F}$ 使 $A \cap X = \varnothing$；因 $X \in \mathcal{F}|_X$，存在 $B \in \mathcal{F}$ 使 $X \subseteq B$，又 $|B| \le k = |X|$ 故 $B = X$。于是 $A \cap B = A \cap X = \varnothing$，与相交性矛盾。$\square$
3. 当 $n \ge 2k$ 时，$\binom{[n]}{\le k}$ 中的最大相交族为星形族 $\mathrm{Star}_i$（逐层对 $1 \le j \le k$ 套用 EKR 即得，大小为 $\sum_{j=1}^{k} \binom{n - 1}{j - 1} = \binom{n - 1}{< k}$）。它的 VC 维数恰好为 $k - 1$：任取不含 $i$ 的 $(k - 1)$-子集 $X$，所有 $\{i\} \cup S$（$S \subseteq X$）均属于 $\mathrm{Star}_i$，从而打散 $X$。

### 5.2 下移位算子 $S_i$ 与 Sauer–Shelah–Perles 引理

如果已知 $\mathcal{F} \subseteq 2^{[n]}$ 的 VC 维数严格小于 $k$，$\mathcal{F}$ 最多能有多少个集合？一个显然达到 $\operatorname{VC\text{-}dim} = k - 1$ 的构造是 $\binom{[n]}{< k}$（所有大小 $\le k - 1$ 的子集），大小为 $\binom{n}{< k}$。下面证明这正是精确上界。

**定理 5.3（Sauer–Shelah–Perles 引理，1972）**：若 $\mathcal{F} \subseteq 2^{[n]}$ 满足 $\operatorname{VC\text{-}dim}(\mathcal{F}) < k$，则

$$
|\mathcal{F}| \le \binom{n}{< k} := \sum_{i=0}^{k - 1} \binom{n}{i}.
$$

*证明（下移位压缩法）*：对每个 $i \in [n]$，定义**下移位（down-shifting / squashing）**算子 $S_i(\mathcal{F}) := \{s_i(A) : A \in \mathcal{F}\}$（也可看作引入虚拟最小元 $0$ 做 $S_{0, i}$ 后再丢掉 $0$）：

$$
s_i(A) := \begin{cases}
A \setminus \{i\}, & i \in A\text{ 且 }A \setminus \{i\} \notin \mathcal{F}, \\
A, & \text{其他情形}.
\end{cases}
$$

与 $S_{ij}$ 完全类似，$S_i$ 保持集合族大小 $|S_i(\mathcal{F})| = |\mathcal{F}|$，且只要 $S_i(\mathcal{F}) \ne \mathcal{F}$ 总元素数 $\sum_{A \in \mathcal{F}} |A|$ 就严格下降，故反复对各 $i \in [n]$ 施加 $S_i$ 必在有限步后终止于一个**下闭族（hereditary family / 单纯复形）** $\widetilde{\mathcal{F}}$（即 $A \in \widetilde{\mathcal{F}},\ B \subseteq A \implies B \in \widetilde{\mathcal{F}}$）。

**关键引理（下移位不增大迹，因而不增大 VC 维数）**：对任意 $\mathcal{F} \subseteq 2^{[n]}$、$i \in [n]$ 及任意 $X \subseteq [n]$，有 $|S_i(\mathcal{F})|_X| \le |\mathcal{F}|_X|$；特别地，$\operatorname{VC\text{-}dim}(S_i(\mathcal{F})) \le \operatorname{VC\text{-}dim}(\mathcal{F})$。

*引理的证明*：若 $i \notin X$，删去 $i$ 不影响任何集合与 $X$ 的交集，故 $S_i(\mathcal{F})|_X = \mathcal{F}|_X$。若 $i \in X$，写 $X = \{i\} \sqcup X'$，将 $2^X$ 配对为 $2^{|X| - 1}$ 对 $\{T_0,\ T_0 \cup \{i\}\}$（$T_0 \subseteq X'$），只需逐对检查 $S_i(\mathcal{F})|_X$ 在每一对中取到的个数不超过 $\mathcal{F}|_X$：
- 若 $T_0 \cup \{i\} \in S_i(\mathcal{F})|_X$，则存在含 $i$ 的集合 $B \in S_i(\mathcal{F})$ 满足 $B \cap X = T_0 \cup \{i\}$。既然含 $i$ 的 $B$ 未被下移位，按定义必有 $B$ 与 $B \setminus \{i\}$ 同时属于 $\mathcal{F}$；两者与 $X$ 取交分别是 $T_0 \cup \{i\}$ 与 $T_0$，故该对中**两个集合全在 $\mathcal{F}|_X$ 中**（上限为 $2$，不等式自动成立）；
- 若 $T_0 \cup \{i\} \notin S_i(\mathcal{F})|_X$ 但 $T_0 \in S_i(\mathcal{F})|_X$，则 $S_i(\mathcal{F})|_X$ 在该对中只占 $1$ 个；而产生 $T_0$ 的原集合 $B \in \mathcal{F}$ 与 $X$ 的交集必是 $T_0$ 或 $T_0 \cup \{i\}$，故 $\mathcal{F}|_X$ 在该对中至少占 $1$ 个。

对全部 $T_0 \subseteq X'$ 求和即得 $|S_i(\mathcal{F})|_X| \le |\mathcal{F}|_X|$。

**收尾**：由关键引理，反复下移位得到的下闭族 $\widetilde{\mathcal{F}}$ 满足 $|\widetilde{\mathcal{F}}| = |\mathcal{F}|$ 且 $\operatorname{VC\text{-}dim}(\widetilde{\mathcal{F}}) < k$。然而对**下闭族**而言，每个成员 $A \in \widetilde{\mathcal{F}}$ 都满足 $2^A \subseteq \widetilde{\mathcal{F}}$，即 **$A$ 自身就被 $\widetilde{\mathcal{F}}$ 打散**！因此 $\widetilde{\mathcal{F}}$ 中不可能存在大小 $\ge k$ 的集合，即 $\widetilde{\mathcal{F}} \subseteq \binom{[n]}{< k}$，立得

$$
|\mathcal{F}| = |\widetilde{\mathcal{F}}| \le \binom{n}{< k}. \quad \square
$$

---

## 小结：移位压缩的统一脉络

| 问题 / 定理 | 压缩算子 | 压缩保持的关键性质 | 压到极值原型后的收尾机制 |
|---|---|---|---|
| EKR 定理与 $t$-星唯一性（§1，HW4 T2） | 层内移位 $S_{ij}$ | 保持大小、保持 $t$-相交性、反射 $t$-星 | 左压缩后按最大元 $n$ 拆分归纳；逆推靠 $K(n-t-1, k-t)$ 连通性 |
| Kruskal–Katona & Lovász（§3，HW4 T5） | 层内移位 $S_{ij}$ | 保持大小、不增大下影 $\partial S_{ij}(\mathcal{F}) \subseteq S_{ij}(\partial\mathcal{F})$ | 左压缩后按最小元 $1$ 拆分，得 $\partial\mathcal{F}_{\bar 1} \subseteq \mathcal{G}$ 与 $\lvert\partial\mathcal{F}\rvert = \lvert\mathcal{G}\rvert + \lvert\partial\mathcal{G}\rvert$，归纳收尾 |
| Katona (1964) 相交族下影（§4.4） | 层内移位 $S_{ij}$ | 同时保持相交性与不增大下影 | 左压缩后按极大过半前缀 $[2i + 1]$ 切分，逐块套 Sperner 下影密度引理 |
| Sauer–Shelah–Perles 引理（§5.2） | 全格下移位 $S_i$ | 保持大小、不增大任意迹 $\lvert S_i(\mathcal{F})\vert_X\rvert \le \lvert\mathcal{F}\vert_X\rvert$ | 压成下闭族 $\widetilde{\mathcal{F}}$，成员自身即被打散，直接落入 $\binom{[n]}{< k}$ |
