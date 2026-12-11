// GATE CSE Computer Organization & Architecture Question Sets: Sets 17 to 20 (20 GATE Qs per set = 80 Qs)

export const COA_SETS_17_TO_20 = [
  // =========================================================================
  // SET 17: Multi-Level Caches (L1/L2), Memory Interleaving & Virtual Memory TLB
  // =========================================================================
  {
    setIndex: 16,
    title: "Set 17: Multi-Level Caches (L1/L2), Memory Interleaving & Virtual Memory TLB",
    subtitle: "Covers Local vs Global miss rates (`Global = L1_miss * L2_local_miss`), 2-level AMAT/EMAT, Low-order vs High-order memory interleaving, and Virtual Memory Page Tables / TLB translation hit rates.",
    checklist: [
      "`EMAT (L1+L2) = t_L1 + MR_L1 * (t_L2 + MR_L2_local * t_RAM)`",
      "`Global Miss Rate (L2) = (L1 misses and L2 misses) / (Total CPU accesses) = MR_L1 * MR_L2_local`",
      "`EMAT (TLB + L1) = h_TLB * t_TLB + (1 - h_TLB) * (t_TLB + t_PT_walk) + ...` (`if TLB serial: t_TLB + (1-h_TLB)*t_walk + EMAT_data`)",
    ],
    traps: [
      "**Local vs Global Miss Rate Trap**: If L1 misses `10%` of CPU requests (`MR_1 = 0.10`), and L2 misses `20%` of requests arriving at L2 (`Local MR_2 = 0.20`), then L2's **Global Miss Rate** is `0.10 * 0.20 = 2%` (`0.02`), NOT `20%`!",
      "**Low-Order Interleaving** assigns consecutive memory addresses across DIFFERENT `M` banks (`Bank = Addr mod M`) so sequential bursts and cache line fills run in parallel across banks (`unlike High-Order interleaving`!).",
    ],
    questions: [
      {
        id: "coa-s17-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory Hierarchy · Two-Level L1/L2 EMAT Calculation",
        syllabusTopic: "Multi-Level Cache EMAT",
        question: "An L1 cache has access time `1 ns` and miss rate `10%` (`0.10`). An L2 cache has access time `10 ns` and **local miss rate `20%` (`0.20`)**. Main RAM access time (`L2 miss penalty`) is `100 ns`. Compute the hierarchical `EMAT` in **`ns`**.",
        answer: 4,
        explanation: "`EMAT = t_L1 + MR_L1 * (t_L2 + MR_L2_local * t_RAM) = 1 + 0.10 * (10 + 0.20 * 100) = 1 + 0.10 * (10 + 20) = 1 + 3 = 4 ns`."
      },
      {
        id: "coa-s17-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Memory Interleaving · Low-Order vs High-Order Interleaving",
        syllabusTopic: "Memory Interleaving",
        question: "Why does **Low-Order Memory Interleaving** (`using bottom log2(M) bits of word address to pick Memory Bank 0..M-1`) dramatically accelerate cache-line burst transfers?",
        options: [
          "Contiguous memory words `W, W+1, W+2, W+3` map to **different independent memory banks**, allowing all `M` banks to cycle simultaneously in overlap (`M x bandwidth`)",
          "All sequential words map onto Bank 0 so Banks 1..3 sleep",
          "It eliminates the page table completely",
          "It turns DRAM into SRAM"
        ],
        answer: 0,
        explanation: "Low-order interleaving spreads consecutive addresses modulo `M` across `M` independent banks (`parallel access on sequential blocks`), whereas high-order interleaving clusters contiguous ranges in one bank (`helpful only for bank expansion/isolation`)."
      },
      {
        id: "coa-s17-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Virtual Memory · TLB Hit/Miss Effective Access Time",
        syllabusTopic: "TLB EMAT Calculation",
        question: "A paged memory system (`1`-level page table in RAM) uses a TLB with `1 ns` lookup time (`always paid!`) and `90%` (`0.90`) hit rate. Main memory (`data + page table entry`) takes `50 ns` per access (`assume no data cache: TLB hit = 1 + 50, TLB miss = 1 + 50 (page table read) + 50 (data read)`). Compute `EMAT` in **`ns`**.",
        answer: 56,
        explanation: "`EMAT = t_TLB + (1 - h_TLB) * t_RAM + t_RAM = 1 + 0.10 * 50 + 50 = 1 + 5 + 50 = 56 ns` (`equivalently 0.90 * 51 + 0.10 * 101 = 45.9 + 10.1 = 56 ns`)."
      },
      {
        id: "coa-s17-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Local vs Global Miss Rate Distinction",
        syllabusTopic: "L1/L2 Miss Rates",
        question: "If `1000` CPU memory references generate `80` L1 misses, and out of those `80` L2 accesses `20` miss L2 (going to RAM), what are L2's **(a) Local Miss Rate** and **(b) Global Miss Rate**?",
        options: [
          "Local `25%`, Global `2%`",
          "Local `2%`, Global `25%`",
          "Both `8%`",
          "Local `20%`, Global `80%`"
        ],
        answer: 0,
        explanation: "Local MR of L2 = `20 / 80 = 25%`. Global MR = `20 / 1000 = 2%` (`= 0.08 * 0.25`)."
      },
      {
        id: "coa-s17-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Virtual Memory · Virtual vs Physical Address Offset Invariance",
        syllabusTopic: "Paging Address Split",
        question: "A system has `48`-bit virtual addresses, `36`-bit physical addresses, and `8 KB` (`2^13`-byte) pages. How many bits are in the **Virtual Page Number (`VPN`)** PLUS **Physical Frame Number (`PFN`)** combined (`VPN_bits + PFN_bits`)?",
        answer: 58,
        explanation: "Page offset = `log2(8 KB) = 13` bits (shared identically by virtual and physical addresses). `VPN = 48 - 13 = 35` bits; `PFN = 36 - 13 = 23` bits. Sum = `35 + 23 = 58` bits."
      },
      {
        id: "coa-s17-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Virtual Memory · TLB Reach & Cache-vs-Paging Comparison",
        syllabusTopic: "TLB & Cache Architecture",
        question: "Which architectural properties of **TLBs & Virtual Memory** are **TRUE**?",
        options: [
          "**TLB Reach** equals `(Number of TLB entries) * (Page Size)`, and increasing page size (`e.g. huge pages 2 MB`) enlarges TLB reach dramatically",
          "On a context switch without ASID/PCID tags, the **TLB must be flushed** so the new process doesn't reuse stale VPN->PFN mappings",
          "A **Page Fault** (`page absent from RAM`) is handled cleanly by the **OS software trap handler** (`milliseconds`), whereas an L1/L2 **Cache Miss** is handled entirely in **hardware** (`nanoseconds`)",
          "Virtual Memory replaces L1 cache and renders physical RAM unnecessary"
        ],
        answer: [0, 1, 2],
        explanation: "Page faults trap to the OS (`disk/SSD swap`), whereas cache misses resolve in hardware; `TLB Reach = entries * page_size`; context switches flush untagged TLBs."
      },
      {
        id: "coa-s17-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Memory Hierarchy · Two-Level L1/L2 Optimization Goal",
        syllabusTopic: "L1 vs L2 Design Goals",
        question: "Why is L1 cache typically designed smaller with lower associativity (`32–64 KB, 4/8-way`) while L2/L3 caches are huge with high associativity (`256 KB–32 MB, 8/16-way`)?",
        options: [
          "L1 optimizes primarily for **ultra-low Hit Latency (`1–4` cycles)** (`matching CPU clock`), whereas L2/L3 optimize primarily for **low Miss Rate** (`filtering slow DRAM misses`)",
          "L2 cannot hold instructions",
          "L1 is built out of DRAM",
          "DRAM ignores L3 misses"
        ],
        answer: 0,
        explanation: "Any delay added to L1 affects EVERY hit (`90%+` of accesses), whereas L2/L3 only trigger on L1 misses (`< 10%`) so saving `40+` ns DRAM trips outweighs `10` ns L2 hit latency."
      },
      {
        id: "coa-s17-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory Interleaving · `8`-Bank Interleaved Word Fetch Time",
        syllabusTopic: "Interleaved Memory Transfer",
        question: "An **`8`-bank low-order interleaved** DRAM takes `1` clock cycle (`2 ns`) to accept an address on the shared address bus (`pipelined 1 bank request per cycle`), `8` cycles (`16 ns`) bank internal access latency, and `1` cycle per word on the data bus (`transferring 1 word every cycle once bank 0 finishes`). How many total clock cycles are required to read **`16`** consecutive words (`starting at Bank 0`)?",
        answer: 25,
        explanation: "Word 0 completes its bank read at `1 (addr) + 8 (access) + 1 (data transfer) = cycle 10` (`if access starts right after addr cycle 1 -> addr at cycle 1, ready after 8 cycles -> transfers word 0 on cycle 10`). Each subsequent consecutive word transfers `1` cycle later (`overlapping bank accesses`!), so `15` more words add `15` cycles -> `10 + 15 = 25` cycles total (`exact formula: 1 + 8 + 16 = 25` when `latency = 8`!)."
      },
      {
        id: "coa-s17-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Virtual Memory · Multi-Level Page Table Purpose",
        syllabusTopic: "Hierarchical Page Tables",
        question: "Why do `64`-bit systems use `4`-level (`or 5`-level) **hierarchical page tables** instead of a single flat linear Page Table array?",
        options: [
          "To slow down TLB misses intentionally",
          "Because a flat `64`-bit (`48`-bit VA) page table with `4 KB` pages would consume `2^36 * 8 B = 512 GB` **per process**, whereas hierarchical tables skip allocating unmapped sparse address ranges (`saving almost all page table RAM!`)",
          "Because `64`-bit CPUs cannot address linear arrays",
          "To store data blocks inside the TLB"
        ],
        answer: 1,
        explanation: "Sparse virtual address spaces (`code near bottom, stack near top`) leave massive regions unmapped; multi-level page tables only allocate leaf sub-tables for populated memory regions."
      },
      {
        id: "coa-s17-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Virtual Memory · TLB Associative Tag Width",
        syllabusTopic: "TLB Tag Sizing",
        question: "A `32`-bit virtual address machine uses `4 KB` pages (`12`-bit offset -> `20`-bit VPN). If its TLB is **`4`-way set-associative** with `64` total entries (`16` sets), how many bits wide is the **TLB Tag** field per entry (`VPN bits - TLB Set Index bits`)?",
        answer: 16,
        explanation: "`VPN = 32 - 12 = 20` bits. Number of TLB sets = `64 / 4 = 16` (`TLB Index = log2(16) = 4` bits). TLB Tag = `20 - 4 = 16` bits."
      },
      {
        id: "coa-s17-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Cache Hierarchy · Exclusive Cache Policy (AMD Ryzen L2/L3)",
        syllabusTopic: "Inclusive vs Exclusive Cache",
        question: "What defines an **Exclusive Cache Hierarchy** (`L1` and `L2` are strictly mutually disjoint)?",
        options: [
          "Every L1 line MUST also be duplicated inside L2",
          "A memory block resides in **EITHER L1 OR L2, NEVER both simultaneously** (`maximizing total unique cached capacity = Size(L1) + Size(L2)` via swap-on-eviction!)",
          "Only instructions sit in L1",
          "L2 is Write-Through exclusively"
        ],
        answer: 1,
        explanation: "Strict Exclusion avoids duplicating `L1` lines inside `L2`: on an L1 miss hitting L2, the block moves to L1 and any evicted dirty/clean L1 victim swaps back into L2."
      },
      {
        id: "coa-s17-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Three-Level L1/L2/L3 Global Misses Count",
        syllabusTopic: "3-Level Miss Count",
        question: "Out of `10,000` CPU memory references, L1 miss rate = `10%`, L2 local miss rate = `50%`, and L3 local miss rate = `20%`. How many total requests actually miss L3 and reach **Main DRAM**?",
        answer: 100,
        explanation: "`L1 misses = 10,000 * 0.10 = 1000`. `L2 misses = 1000 * 0.50 = 500`. `L3 misses = 500 * 0.20 = 100` DRAM accesses (`Global L3 MR = 1%`)."
      },
      {
        id: "coa-s17-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Virtual Memory · Page Table Entry (`PTE`) Protection Bits",
        syllabusTopic: "PTE Control Bits",
        question: "Which metadata bits are stored inside each Page Table Entry (`PTE`), allowing hardware + OS to enforce memory protection and efficient paging?",
        options: [
          "Valid/Present bit, Read/Write/Execute permission bits, User/Kernel bit, Referenced bit, and **Dirty/Modified bit**",
          "Opcode, ALUOp, and RegDst bits",
          "Parity bits for CPU registers",
          "Booth multiplier recoding bits"
        ],
        answer: 0,
        explanation: "PTEs hold the physical frame number `PFN` plus Present, R/W/X permissions, User/Supervisor, Referenced (LRU clock), and Dirty (write-back swap indicator) bits."
      },
      {
        id: "coa-s17-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Cache · Combined TLB + L1 Cache Hit Access Time",
        syllabusTopic: "TLB + L1 EMAT",
        question: "In a sequential **PIPT (`Physically Indexed, Physically Tagged`)** pipeline, **EVERY memory reference** must translate VA->PA via TLB FIRST (`1 ns` on TLB hit; `90%` TLB hit rate, `10%` TLB miss costing `40 ns` walk) and THEN check L1 Cache (`2 ns` L1 hit; `95%` L1 hit rate, `5%` L1 miss costing `40 ns` RAM fetch). Compute `EMAT` (`t_TLB_eff + t_L1_eff`) in **`ns`**.",
        answer: 9,
        explanation: "`t_TLB_eff = 1 + 0.10 * 40 = 5 ns`. `t_L1_eff = 2 + 0.05 * 40 = 4 ns`. Total `EMAT = 5 + 4 = 9 ns`!"
      },
      {
        id: "coa-s17-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Memory Hierarchy · Virtual Memory vs Hardware Cache Differences",
        syllabusTopic: "VM vs Cache Comparison",
        question: "Which architectural design differences between **Virtual Memory (Paging)** and **CPU Hardware Caches** stem from VM's huge Disk/SSD miss penalty (`~10^5–10^7` cycles)?",
        options: [
          "Page sizes are large (`4 KB – 2 MB`) compared to cache lines (`64 bytes`)",
          "Main memory page placement is **Fully Associative** (backed by a software-managed Page Table) to eliminate conflict page faults completely",
          "Virtual Memory ALWAYS uses **Write-Back** (using the PTE Dirty bit) — NEVER Write-Through to disk!",
          "Virtual Memory uses Direct-Mapped frame placement in RAM to avoid page fault overhead"
        ],
        answer: [0, 1, 2],
        explanation: "Because page faults cost millions of cycles, OS virtual memory uses large pages (`4 KB+`), **Fully Associative** RAM placement (`any frame can hold any virtual page`), and **Write-Back** exclusively."
      },
      {
        id: "coa-s17-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Virtual Memory · Inverted Page Table Entries Sizing",
        syllabusTopic: "Inverted Page Table",
        question: "A `64`-bit computer has **`1 GB`** (`2^30` bytes) of physical RAM and `4 KB` (`2^12` bytes) pages. Under an **Inverted Page Table** (`exact 1 entry per physical RAM frame`), how many entries are in the system-wide Inverted Page Table (`in thousands: entries / 1024`)?",
        answer: 256,
        explanation: "Number of physical RAM frames = `1 GB / 4 KB = 2^30 / 2^12 = 2^18 = 262,144 = 256K` entries (`256 * 1024`). Dividing by `1024` gives `256`."
      },
      {
        id: "coa-s17-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Memory Interleaving · Bank Conflict on Non-Unit Stride",
        syllabusTopic: "Bank Conflicts",
        question: "On an `8`-bank low-order interleaved memory (`Bank = WordAddr mod 8`), accessing array elements at word stride **`8`** (`addresses 0, 8, 16, 24, ...`) causes:",
        options: [
          "Maximum `8`-way parallel speedup",
          "**Worst-case bank conflict**: ALL accesses hit **Bank `0` repeatedly**, serializing memory bandwidth to `1`-bank speed!",
          "Zero DRAM row activations",
          "Cache size doubling"
        ],
        answer: 1,
        explanation: "Striding by a multiple of the bank count `M = 8` (`gcd(stride, M) = 8`) maps every request onto the same single bank (`0`), losing all interleaving parallelism (`whereas odd strides like 3 or prime M spread evenly!`)."
      },
      {
        id: "coa-s17-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Virtual Memory · TLB Reach Calculation",
        syllabusTopic: "TLB Reach",
        question: "A TLB has `64` entries and the OS uses `4 KB` base pages (`TLB Reach = 256 KB`). If the OS switches an array workload to `64 KB` large pages, what is the new **TLB Reach in `MB`** (`1 MB = 1024 KB`)?",
        answer: 4,
        explanation: "`TLB Reach = 64 entries * 64 KB/entry = 4096 KB = 4 MB`."
      },
      {
        id: "coa-s17-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Cache · Write-Through + L2 Interaction",
        syllabusTopic: "Multi-Level Write Policy",
        question: "If L1 is **Write-Through** into L2, and L2 is **Write-Back** to RAM, which cache MUST store a `Dirty` bit?",
        options: [
          "L1 only",
          "**L2 ONLY** (`L1 sends every write straight through to L2, so L2 holds modified dirty blocks before evicting to RAM`)",
          "Neither L1 nor L2",
          "TLB only"
        ],
        answer: 1,
        explanation: "A Write-Through L1 never holds dirty un-propagated data relative to L2; only Write-Back L2 needs `Dirty` bits relative to main RAM."
      },
      {
        id: "coa-s17-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Memory Hierarchy · Two-Level Miss Rate Improvement",
        syllabusTopic: "Two-Level EMAT",
        question: "Without L2: `EMAT_1 = 1 + 0.10 * 100 = 11 ns` (`L1 = 1 ns`, `L1 miss = 10%`, `RAM = 100 ns`). Adding an L2 cache (`t_L2 = 10 ns`) achieves local L2 miss rate `20%`. How many **nanoseconds (`ns`) faster** is `EMAT_2` than `EMAT_1` (`EMAT_1 - EMAT_2`)?",
        answer: 7,
        explanation: "`EMAT_2 = 1 + 0.10 * (10 + 0.20 * 100) = 1 + 0.10 * 30 = 4 ns`. Reduction `EMAT_1 - EMAT_2 = 11 - 4 = 7 ns`."
      }
    ]
  },

  // =========================================================================
  // SET 18: Input/Output Organization — Programmed I/O, Interrupts & DMA Modes
  // =========================================================================
  {
    setIndex: 17,
    title: "Set 18: Input/Output Organization — Programmed I/O, Interrupts & DMA Modes",
    subtitle: "Covers Programmed I/O (Busy-Wait Polling), Interrupt-Driven I/O (Vectored/Masking/Daisy-Chain), DMA transfer modes (`Burst, Cycle Stealing, Transparent`), and Memory-Mapped vs Isolated I/O.",
    checklist: [
      "`Programmed I/O`: CPU wastes ~100% cycles polling status flag; `Interrupt-Driven`: CPU runs other tasks until byte/word IRQ arrives; `DMA`: DMAC takes bus control for whole block transfers (`interrupting CPU ONLY once at end!`)",
      "`Burst DMA` stalls CPU continuously for whole block (`fastest I/O`); `Cycle Stealing` steals `1` bus cycle per word (`CPU keeps running mostly`)",
      "`Memory-Mapped I/O`: shares RAM address space & `LOAD/STORE` instructions; `Isolated (Port-Mapped) I/O`: separate `IN/OUT` instructions & `I/O-M'` pin",
    ],
    traps: [
      "**DMA CPU Overhead Calculation**: During **Cycle-Stealing DMA** transferring `B` bytes from a disk at `R` bytes/sec over a `W`-byte bus taking `t_bus` per transfer, the fraction of CPU cycles stolen is `((R / W) * t_bus)`! Notice CPU does NOT stall during slow mechanical/device byte assembly into DMA's internal buffer — ONLY during actual **memory bus write bursts**!",
      "In **Interrupt-Driven I/O**, each word interrupts the CPU (saving PC+registers), whereas **DMA** executes the entire block transfer autonomously and raises **`1` single interrupt** when `WordCount == 0`!",
    ],
    questions: [
      {
        id: "coa-s18-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE I/O · Polling vs Interrupt vs DMA Throughput",
        syllabusTopic: "I/O Transfer Modes",
        question: "Which I/O transfer mechanism shifts high-speed multi-kilobyte block transfers (`e.g. NVMe SSD or Network NIC`) between peripheral and RAM with **ZERO per-word CPU instruction intervention**, interrupting the CPU only once when the full block finishes?",
        options: [
          "Programmed I/O (Polling)",
          "Interrupt-Driven I/O",
          "**Direct Memory Access (DMA)**",
          "Daisy-Chain Polling"
        ],
        answer: 2,
        explanation: "A DMA Controller (`DMAC`) becomes Bus Master to read/write blocks straight to/from RAM (`updating Address Register and Byte Counter in hardware`) and raises just 1 completion interrupt at the end."
      },
      {
        id: "coa-s18-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · Cycle-Stealing DMA Stolen CPU Time Percentage",
        syllabusTopic: "DMA Cycle Stealing Overhead",
        question: "A hard disk transfers data via **Cycle-Stealing DMA** at `10 MB/s` (`10 * 10^6 bytes/s`, `4`-byte words = `2.5 * 10^6` words/s) into a CPU memory whose word write takes `40 ns` (`1` stolen bus cycle per `4`-byte word). What **percentage (`0..100`)** of the CPU's memory bus time is stolen by DMA?",
        answer: 10,
        explanation: "DMA bus writes/sec = `(10 * 10^6) / 4 = 2.5 * 10^6` transfers/sec. Stolen time per second = `2.5 * 10^6 * 40 * 10^(-9) s = 0.10 s` = **`10%`**!"
      },
      {
        id: "coa-s18-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · Polling Overhead vs Interrupt-Driven I/O",
        syllabusTopic: "Polling CPU Overhead",
        question: "A `50 MHz` (`50 * 10^6` cycles/s) CPU polls a serial port `50,000` times per second (`50 kHz`), spending `200` clock cycles per poll check. What **percentage (`0..100`)** of total CPU cycles is wasted on polling?",
        answer: 20,
        explanation: "Cycles spent polling/sec = `50,000 * 200 = 10,000,000` cycles/sec. Fraction of `50,000,000` cycles/sec = `10 / 50 = 0.20 = 20%`."
      },
      {
        id: "coa-s18-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE I/O · Memory-Mapped I/O vs Isolated Port I/O",
        syllabusTopic: "I/O Addressing Spaces",
        question: "How does **Memory-Mapped I/O** (`used by ARM, RISC-V, modern PCIe BARs`) differ from **Isolated (`Port-Mapped`) I/O** (`used by x86 IN/OUT`)?",
        options: [
          "Memory-Mapped I/O uses special `IN/OUT` opcodes exclusively",
          "Memory-Mapped I/O assigns device control/data registers addresses inside the **regular physical memory address space**, accessed via normal `LOAD`/`STORE` instructions (`no extra I/O pins or I/O opcodes needed`)",
          "Isolated I/O allows ALU instructions directly on disk sectors",
          "Memory-Mapped I/O works only without a bus"
        ],
        answer: 1,
        explanation: "Memory-Mapped I/O maps device registers onto physical addresses (`reducing RAM range slightly while keeping full addressing-mode/instruction support via LOAD/STORE`)."
      },
      {
        id: "coa-s18-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · Burst-Mode DMA Block Transfer Time",
        syllabusTopic: "Burst DMA Latency",
        question: "A `100 MHz` (`10 ns` cycle) bus transfers `4` bytes per cycle. In **Burst-Mode DMA**, transferring a `4 KB` (`4096` bytes) disk buffer takes `1` initial bus-grant/address cycle + `1` cycle per `4`-byte word (`plus 0 wait states`). How many total **clock cycles** does the CPU lose (`Wait state`) during this DMA burst?",
        answer: 1025,
        explanation: "`4096` bytes / `4` bytes/cycle = `1024` data cycles + `1` setup/grant cycle = `1025` cycles (`10.25 microseconds`)."
      },
      {
        id: "coa-s18-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE I/O · Interrupt Handling Hardware Sequence",
        syllabusTopic: "Interrupt Execution Sequence",
        question: "When an external hardware **Interrupt (`IRQ`)** arrives and is accepted by a CPU, which steps occur cleanly?",
        options: [
          "The CPU finishes the **currently executing machine instruction** before servicing the interrupt (`preserving clean architectural state`)",
          "Current **`PC`** (and Status Flags `PSW`) are saved onto the stack (`or special exception registers like sepc/EPC`) and further maskable interrupts are disabled (`unless nested interrupts explicitly enabled`)",
          "For a **Vectored Interrupt**, the interrupting device places a vector number/offset onto the data bus so CPU jumps directly to its specific **ISR** in the Interrupt Vector Table (`IVT`)",
          "The CPU immediately aborts halfway through an `ADD` ALU gate and discards `PC`"
        ],
        answer: [0, 1, 2],
        explanation: "External interrupts are always sampled at instruction boundaries (`unlike synchronous traps/faults`), save `PC`+`PSW`, and dispatch cleanly via the IVT vector address."
      },
      {
        id: "coa-s18-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE I/O · Non-Maskable Interrupt (`NMI`) Role",
        syllabusTopic: "NMI vs Maskable IRQ",
        question: "Which interrupt line **CANNOT be disabled** by clearing the CPU Interrupt-Enable flag (`CLI` / `IF = 0`), being reserved for catastrophic hardware events like imminent power loss or ECC RAM parity errors?",
        options: [
          "Standard `INTR` (`Maskable IRQ`)",
          "**`NMI` (Non-Maskable Interrupt)**",
          "Timer tick `IRQ0`",
          "DMA Acknowledge (`DACK`)"
        ],
        answer: 1,
        explanation: "`NMI` bypasses the `IF` interrupt-mask flip-flop to guarantee immediate CPU attention during fatal hardware/power failures."
      },
      {
        id: "coa-s18-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · DMAC Internal Register Count & Initialization",
        syllabusTopic: "DMA Controller Registers",
        question: "Consider a `16`-bit Interrupt Vector Table (`IVT`) holding `256` entries (`Interrupt 0..255`). Each entry stores a `4`-byte (`32`-bit) ISR pointer address (`like x86 32-bit real/flat or ARM IVT`). What is the total size of the IVT in **bytes** (`or kilobytes` -> enter in **KB**, `1 KB = 1024 bytes`)?",
        answer: 1,
        explanation: "`256` vectors × `4` bytes/vector = `1024` bytes = `1 KB`."
      },
      {
        id: "coa-s18-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE I/O · DMA Cache Coherence Problem",
        syllabusTopic: "DMA & Caches",
        question: "Suppose CPU data lives ONLY in a **Write-Back L1 Cache** (`Dirty = 1`, stale value still sitting in main RAM!). If a peripheral **DMA write-to-disk** reads straight from main RAM bypassing the L1 cache, what bug occurs (`unless hardware cache-snooping or OS cache flush runs`)?",
        options: [
          "CPU clock drops",
          "**Stale-Data Coherence Hazard**: DMA reads obsolete stale data from RAM instead of the updated dirty cache block (`or DMA read-from-disk overwrites RAM leaving stale L1 cached data!`)",
          "DMA writes into CPU registers",
          "Page table shrinks"
        ],
        answer: 1,
        explanation: "Because DMA targets physical RAM directly, stale Write-Back dirty blocks in cache (`or stale cached blocks after DMA RAM writes`) must be flushed/invalidated by OS software or snooped by IOMMU/cache hardware."
      },
      {
        id: "coa-s18-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · Interrupt Overhead Cycles vs Polling Comparison",
        syllabusTopic: "Interrupt Performance",
        question: "A fast NIC triggers `20,000` packet interrupts/sec, with each interrupt handler + context save/restore consuming `250` cycles on a `100 MHz` (`100 * 10^6` cycles/s) CPU. What **percentage (`0..100`)** of the CPU is consumed purely by interrupt servicing?",
        answer: 5,
        explanation: "`20,000 interrupts/s * 250 cycles/interrupt = 5,000,000` cycles/sec. Out of `100,000,000` cycles/sec: `5 / 100 = 5%`."
      },
      {
        id: "coa-s18-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE I/O · Transparent (Hidden) DMA Mode",
        syllabusTopic: "DMA Transfer Modes",
        question: "In **Transparent (`Hidden`) Mode DMA**, when is the DMA controller allowed to perform a memory transfer?",
        options: [
          "Continuously until the entire `64 KB` finishes (`Burst`)",
          "Strictly during **CPU internal execution/decode cycles when the CPU is NOT using the external system bus** (`so CPU runs with ZERO stolen cycles!`)",
          "Only during `NMI`",
          "Only when caches are empty"
        ],
        answer: 1,
        explanation: "Transparent DMA steals ZERO bus cycles from the CPU by issuing transfers solely during cycles when the CPU works internally (`ALU / cache hit`) without external bus traffic (`slowest DMA mode yet zero CPU slowdown!`)."
      },
      {
        id: "coa-s18-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · DMA Controller Required Hardware Registers",
        syllabusTopic: "DMAC Architecture",
        question: "What minimum integer count of essential registers (`Address Register, Byte/Word Counter, Control/Status Register`) does a single basic `1`-channel DMA controller contain (`excluding data FIFO`)?",
        answer: 3,
        explanation: "Every basic DMA channel needs: (1) **Memory Address Register (`MAR`)**, (2) **Word/Byte Count Register**, and (3) **Control & Status Register** (`3` registers)."
      },
      {
        id: "coa-s18-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE I/O · DMA Bus Request (`HOLD` / `HLDA`) Handshake",
        syllabusTopic: "DMA Bus Protocol",
        question: "What pair of control signals implements bus handover between the CPU and DMA Controller on classic microprocessor buses?",
        options: [
          "`RAS` and `CAS`",
          "**`HOLD` (or `BR` Bus Request from DMA -> CPU) and `HLDA` (`BG` Bus Grant from CPU -> DMA)**",
          "`MemRead` and `RegDst`",
          "`PRE` and `CLR`"
        ],
        answer: 1,
        explanation: "DMAC asserts `HOLD`/`BR`; CPU tri-states its address/data/control lines at the end of the current bus cycle and replies `HLDA`/`BG`, granting bus mastership to the DMAC."
      },
      {
        id: "coa-s18-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · UART Baud Rate & Byte Rate (8N1)",
        syllabusTopic: "Serial Communication Framing",
        question: "An asynchronous RS-232 serial port runs at **`115,200` baud (bits/sec)** using `8N1` framing (`1 Start bit + 8 Data bits + 0 Parity + 1 Stop bit = 10 bits per byte`). How many **useful data bytes per second** can it transfer (`115200 / 10`)?",
        answer: 11520,
        explanation: "With `10` wire bits per `8`-bit byte (`20%` framing overhead), throughput = `115,200 / 10 = 11,520` bytes/sec."
      },
      {
        id: "coa-s18-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE I/O · I/O Interface & Priority Interrupt Techniques",
        syllabusTopic: "Interrupt Priority & PIC",
        question: "Which statements about **Interrupts and I/O Interfaces** are **TRUE**?",
        options: [
          "A **Programmable Interrupt Controller (`PIC` / APIC)** assigns configurable priority levels (`e.g. IRQ0..IRQ15`) and supports masking individual IRQs",
          "**Programmed I/O** (`busy-waiting on Status Register bit`) can waste over `95%` of CPU time on slow devices like keyboards/printers",
          "With **Memory-Mapped I/O**, device status registers must NOT be aggressively **cached** (`marked uncacheable / volatile`) so CPU sees real hardware updates!",
          "An `IN` instruction in x86 accesses the exact same address pins with `I/O-M' = Memory` active"
        ],
        answer: [0, 1, 2],
        explanation: "In Isolated I/O (`x86 IN/OUT`), hardware activates the separate **I/O** control state (`NOT Memory`) so port `0x60` never collides with RAM address `0x60`. Memory-mapped I/O MUST bypass CPU data caches (`uncacheable MMIO`)."
      },
      {
        id: "coa-s18-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · DMA Interrupts Reduced vs Byte-Interrupts",
        syllabusTopic: "DMA Interrupt Savings",
        question: "Transferring a `64 KB` (`65,536` bytes) file over a `1`-byte interrupt-driven peripheral generates `65,536` interrupts. Switching to **DMA** generates `1` single completion interrupt (`plus 0 setup interrupts`). How many **fewer interrupts** (`saved interrupts`) occur (`65536 - 1`)?",
        answer: 65535,
        explanation: "`65,536 - 1 = 65,535` interrupts eliminated by offloading byte transfers to DMA."
      },
      {
        id: "coa-s18-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE I/O · Bus Master Priority (`DMA > CPU`) Rationale",
        syllabusTopic: "Bus Arbitration Priority",
        question: "In bus arbitration between the CPU and a DMA controller driving a streaming high-speed disk/ADC, why is **DMA normally granted HIGHER bus priority than the CPU**?",
        options: [
          "CPU has larger caches",
          "Because the CPU can safely wait `1` cycle (`stalling at no data loss`), whereas **slowing down a streaming physical peripheral causes real-time buffer overrun and lost data**!",
          "Because DMA cannot wait for HLDA",
          "Because CPU runs at lower clock"
        ],
        answer: 1,
        explanation: "Real-time rotating disks, NICs, and ADCs drop incoming bytes if internal small buffers overflow (`overrun`), whereas CPU computations simply pause cleanly."
      },
      {
        id: "coa-s18-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · `1`-Bit Ready/Done Flag Spin-Loop Latency",
        syllabusTopic: "Polling vs Interrupt Latency",
        question: "A device raises its `READY` bit every `2000` CPU cycles. A polling loop takes `10` CPU cycles per iteration (`test bit + branch`), whereas an Interrupt ISR takes `100` cycles overhead per ready event (`and polls ZERO times between events`). How many cycles per `2000`-cycle interval are **SAVED** by switching from Polling (`200 * 10 = 2000` wasted!) to Interrupt-Driven (`100` overhead)?",
        answer: 1900,
        explanation: "Continuous busy-wait polling burns the entire `2000` cycles, while Interrupt mode spends only `100` cycles handling the event (`freeing 2000 - 100 = 1900 cycles for useful work!`)."
      },
      {
        id: "coa-s18-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE I/O · I/O Channel / I/O Processor (IOP) Role",
        syllabusTopic: "I/O Processors",
        question: "Unlike a basic DMA controller that transfers a single raw contiguous block, an **I/O Processor (`IOP` / IBM Channel)** can:",
        options: [
          "Execute its own dedicated **channel program** from main memory (`performing scatter-gather chaining, code translation, and device error recovery independently of CPU`)",
          "Replace CPU ALU arithmetic completely",
          "Eliminate main RAM",
          "Run only programmed polling"
        ],
        answer: 0,
        explanation: "An `IOP` is a specialized auxiliary processor fetching channel control words (`CCWs`) from RAM to orchestrate complex multi-buffer scatter/gather I/O autonomously."
      },
      {
        id: "coa-s18-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE I/O · Daisy-Chain Interrupt Resolution Steps",
        syllabusTopic: "Vectored & Daisy-Chain IRQ",
        question: "`8` devices (`D0` closest to CPU, `D7` farthest) share one wired-OR `INTR` line and an `INTA` daisy-chain. If `D2` (`3rd device`) and `D6` (`7th device`) assert `INTR` simultaneously, which device index (`0..7`) intercepts `INTA` first and places its vector onto the data bus?",
        answer: 2,
        explanation: "`INTA` travels `D0 -> D1 -> D2 -> ...`: `D0` and `D1` pass `INTA` along (`not requesting`), and **`D2`** intercepts `INTA` (`blocking D6` until `D2` finishes!)."
      }
    ]
  },

  // =========================================================================
  // SET 19: Performance Evaluation — CPU Time, CPI, Speedup & Amdahl's Law
  // =========================================================================
  {
    setIndex: 18,
    title: "Set 19: Performance Evaluation — CPU Time, CPI, Speedup & Amdahl's Law",
    subtitle: "Covers CPU Performance Iron Law (`CPU_Time = IC * CPI / f_clk`), Weighted CPI comparisons, Amdahl's Law (`1 / ((1 - f) + f / s)`), Gustafson's Law, MIPS pitfalls, and Benchmarks (`SPEC`).",
    checklist: [
      "`CPU Time = (Instruction Count * Avg CPI) / Clock Rate` = `IC * CPI * T_clk`",
      "**Amdahl's Law**: `Speedup = 1 / ((1 - f) + f / s)` -> Maximum asymptotic speedup as `s -> inf` is strictly **`1 / (1 - f)`**!",
      "`SPEC` ratio geometric mean; avoid comparing raw `MIPS` across DIFFERENT ISAs (`RISC vs CISC`)!",
    ],
    traps: [
      "**Amdahl's Law Infinite Speedup Bound**: If `40%` of a program CANNOT be parallelized/accelerated (`sequential fraction 1 - f = 0.40`, `f = 0.60`), even `1,000,000` infinite-speed cores can NEVER beat `1 / 0.40 = 2.5x` total speedup!",
      "**`MIPS` Trap**: `MIPS = f_clk / (CPI * 10^6)`. Compiler optimizations that delete redundant instructions (`lowering IC` yet raising average `CPI` if mostly fast `1`-cycle NOP/MOVs were removed!) can make execution **FASTER** even while **`MIPS` drops**!",
    ],
    questions: [
      {
        id: "coa-s19-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Amdahl's Law Upper Speedup Limit",
        syllabusTopic: "Amdahl's Law",
        question: "`80%` (`f = 0.80`) of a program's execution time is parallelizable (`speedup = s`), while the remaining `20%` (`0.20`) is strictly sequential. What is the **maximum possible overall speedup** even with an infinite number of parallel cores (`s -> infinity`)?",
        answer: 5,
        explanation: "`S_max = 1 / (1 - f) = 1 / (1 - 0.80) = 1 / 0.20 = 5x`."
      },
      {
        id: "coa-s19-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Amdahl's Law With Finite Accelerator",
        syllabusTopic: "Amdahl's Law Calculation",
        question: "Floating-point instructions take **`60%` (`f = 0.60`)** of total CPU execution time on a benchmark. Adding a hardware FPU speeds up FP execution by **`6x`** (`s = 6`), leaving non-FP execution unchanged. What is the exact **Overall Speedup** (`integer`)?",
        answer: 2,
        explanation: "`Speedup = 1 / ((1 - 0.60) + 0.60 / 6) = 1 / (0.40 + 0.10) = 1 / 0.50 = 2`."
      },
      {
        id: "coa-s19-q3",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Performance · Why Higher MIPS Can Mean Slower Execution",
        syllabusTopic: "MIPS Fallacy",
        question: "Why is **MIPS (`Million Instructions Per Second`)** fundamentally flawed for comparing two programs or processors with different ISAs (`or before/after compiler optimization`)?",
        options: [
          "MIPS ignores clock frequency",
          "MIPS ignores **Instruction Count (`IC`)**: a CISC machine executing `1` powerful instruction instead of `4` simple RISC instructions executes faster despite having **lower MIPS** (`and deleting fast redundant ALU instructions can lower MIPS while speeding up total runtime!`)",
          "MIPS always equals CPI",
          "MIPS measures RAM latency only"
        ],
        answer: 1,
        explanation: "`ExecTime = IC * CPI / f_clk = IC / (MIPS * 10^6)`. Because `MIPS` omits `IC`, it fails across ISAs (`RISC vs CISC`) and compiler optimizations."
      },
      {
        id: "coa-s19-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Iron Law Compiler Optimization Effect",
        syllabusTopic: "CPU Execution Time",
        question: "Before optimization on a `2 GHz` CPU, Program P executes `10^9` instructions at `CPI = 2.0` (`Time = 1.0 s`). An optimizer removes `40%` of instructions (`IC_new = 0.6 * 10^9`), while `CPI_new` rises slightly to `2.5` (`fewer trivial ALU ops left`). Compute `(New Execution Time in milliseconds)` (`1 s = 1000 ms`).",
        answer: 750,
        explanation: "`Time_new = (0.6 * 10^9 * 2.5) / (2 * 10^9 Hz) = 1.5 / 2 = 0.75 s = 750 ms` (`25%` faster overall even though CPI rose and MIPS fell from `1000` to `800`!)."
      },
      {
        id: "coa-s19-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Performance · SPEC Benchmark Geometric Mean",
        syllabusTopic: "Benchmarks & Averaging",
        question: "Why does the industry-standard **SPEC** benchmark suite summarize normalized performance ratios across multiple programs using the **Geometric Mean** `(prod r_i)^(1/n)` instead of the Arithmetic Mean?",
        options: [
          "Arithmetic mean always underestimates speedup",
          "Geometric Mean is **scale/reference-machine invariant** (`if Computer A is 2x faster than B on GeoMean using Ref1, it remains 2x faster on GeoMean using Ref2!`), whereas Arithmetic Mean flips rankings depending on which reference machine is chosen",
          "Harmonic mean applies to dimensionless ratios",
          "Geometric mean ignores execution times"
        ],
        answer: 1,
        explanation: "`GeoMean(T_ref / T_A) / GeoMean(T_ref / T_B) = GeoMean(T_B / T_A)` cancels out the reference computer completely, giving consistent relative rankings."
      },
      {
        id: "coa-s19-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Performance · CPU Iron Law Three Factors",
        syllabusTopic: "CPU Performance Equation",
        question: "Which factors directly appear in the fundamental **CPU Time Iron Law** (`CPU_Time = IC * CPI * T_clk`)?",
        options: [
          "**Instruction Count (`IC`)** — determined primarily by ISA and Compiler optimization",
          "**Cycles Per Instruction (`CPI`)** — determined by microarchitecture (pipeline hazards, cache misses, functional unit latency) and instruction mix",
          "**Clock Cycle Time (`T_clk = 1 / f_clk`)** — determined by silicon process technology and critical-path pipeline depth",
          "Disk sector size (`4 KB`)"
        ],
        answer: [0, 1, 2],
        explanation: "Every CPU architectural improvement optimizes `IC`, `CPI`, and/or `T_clk` (`while avoiding harming the others enough to lose total runtime`)."
      },
      {
        id: "coa-s19-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Weighted CPI Multi-Class Speedup",
        syllabusTopic: "CPI Optimization",
        question: "A CPU executes `ALU` (`50%`, `CPI=1`), `Load/Store` (`30%`, `CPI=4`), and `Branch` (`20%`, `CPI=3`). Compute initial average `CPI_1 * 10` (`= 23`). Now a better cache drops `Load/Store` `CPI` from `4` down to `2`. Compute `(CPI_1 - CPI_2) * 10` (`i.e. cycles saved per 10 instructions`).",
        answer: 6,
        explanation: "`CPI_1 = 0.5(1) + 0.3(4) + 0.2(3) = 0.5 + 1.2 + 0.6 = 2.3`. `CPI_2 = 0.5(1) + 0.3(2) + 0.2(3) = 1.7`. `(2.3 - 1.7) * 10 = 6`."
      },
      {
        id: "coa-s19-q8",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Performance · Gustafson's Law Scaled Speedup",
        syllabusTopic: "Gustafson vs Amdahl",
        question: "How does **Gustafson's Law** (`Scaled Speedup = s + (1 - s) * f_serial`, or `N - f_serial * (N - 1)`) revise Amdahl's pessimistic parallel scaling conclusion?",
        options: [
          "By assuming problem size is permanently fixed forever",
          "By observing that in practice, given `N` processors, users **scale UP the parallel workload problem size** to compute higher-resolution problems in the SAME constant runtime rather than shrinking runtime on a tiny fixed input",
          "By eliminating sequential portions via compilers",
          "By running single-threaded code across `N` cores simultaneously"
        ],
        answer: 1,
        explanation: "Fixed-time scaling (Gustafson) scales work linearly with processors `N`, achieving near-linear `N - alpha*(N - 1)` scaled speedup (`whereas Amdahl fixes total work`)."
      },
      {
        id: "coa-s19-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Two Sequential Enhancements Amdahl",
        syllabusTopic: "Compound Amdahl's Law",
        question: "Original runtime = `100 s`: `50 s` is Matrix Math, `30 s` is I/O, and `20 s` is Control. Upgrading Matrix Math by **`5x`** (`50 -> 10 s`) AND upgrading I/O by **`3x`** (`30 -> 10 s`) gives total new runtime = `10 + 10 + 20 = 40 s`. Compute `10 * Overall_Speedup` (`100 / 40 * 10`).",
        answer: 25,
        explanation: "`T_new = 50/5 + 30/3 + 20 = 10 + 10 + 20 = 40 s`. `Speedup = 100 / 40 = 2.5`. `10 * 2.5 = 25`."
      },
      {
        id: "coa-s19-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Power & Frequency Cubic/Quadratic Scaling",
        syllabusTopic: "Dynamic Power Formula",
        question: "CMOS Dynamic Power obeys `P = C * V^2 * f` (`or alpha * C * V^2 * f`). If an engineer lowers supply voltage **`V` by `50%` (`V -> 0.5 V`)** and reduces clock frequency **`f` by `50%` (`f -> 0.5 f`)**, by what factor does Dynamic Power **`P_old / P_new`** shrink?",
        answer: 8,
        explanation: "`P_new / P_old = (0.5)^2 * (0.5) = 0.25 * 0.5 = 1 / 8`, so dynamic power drops by a factor of `8x`!"
      },
      {
        id: "coa-s19-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Performance · Harmonic Mean for Rates (`MFLOPS / MBps`)",
        syllabusTopic: "Rate Averaging",
        question: "If a processor executes equal amounts of work across `n` benchmarks at measured execution **rates** (`R_1, R_2, ..., R_n` in MFLOPS or instructions/sec), which mean gives the exact true average rate (`Total Work / Total Time`)?",
        options: [
          "Arithmetic mean of rates",
          "**Harmonic Mean**: `n / sum (1 / R_i)`",
          "Maximum of rates",
          "Mode of rates"
        ],
        answer: 1,
        explanation: "With equal work `W` per benchmark, total time is `sum (W / R_i)`, so overall rate `(n * W) / sum(W / R_i)` equals the exact **Harmonic Mean** of rates."
      },
      {
        id: "coa-s19-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Reverse-Solving Required Accelerator Speedup",
        syllabusTopic: "Inverse Amdahl's Law",
        question: "We need an overall speedup of **`2x`** (`S = 2`). An optimization speeds up **`75%` (`f = 0.75`)** of the program (`leaving 25% untouched`). What speedup factor `s` MUST the `75%` portion achieve (`1 / (0.25 + 0.75/s) = 2`)?",
        answer: 3,
        explanation: "`1 / (0.25 + 0.75 / s) = 2 => 0.25 + 0.75 / s = 0.50 => 0.75 / s = 0.25 => s = 3`."
      },
      {
        id: "coa-s19-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Performance · Dark Silicon & Multi-Core Power Wall",
        syllabusTopic: "Power Wall",
        question: "Why did CPU manufacturers hit the **Power Wall** around ~2005 (`stalling single-core clock scaling around 3–5 GHz` and pivoting to Multi-Core processors)?",
        options: [
          "Dennard scaling (`voltage dropping proportionally with transistor shrinking`) ended around `~1V`, causing power density (`Watts/cm^2`) to surge unsustainably if clocks scaled further",
          "Transistors stopped shrinking",
          "Caches became infinitely fast",
          "Binary numbers changed to ternary"
        ],
        answer: 0,
        explanation: "When threshold voltage leakage prevented further `V` scaling (`breakdown of Dennard scaling`), raising `f` escalated heat flux past air-cooling limits — forcing parallel multi-core architectures at moderate frequencies."
      },
      {
        id: "coa-s19-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Compute MIPS Rating From Clock and CPI",
        syllabusTopic: "MIPS Calculation",
        question: "A CPU runs at **`2.4 GHz`** (`2400 MHz`) with an average `CPI = 1.6` on a benchmark. What is its **`MIPS` (`Million Instructions Per Second`)** rating (`2400 / 1.6`)?",
        answer: 1500,
        explanation: "`MIPS = f_clk(MHz) / CPI = 2400 / 1.6 = 1500 MIPS`."
      },
      {
        id: "coa-s19-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Performance · Amdahl's Law Design Insights",
        syllabusTopic: "Amdahl Insights",
        question: "Which engineering principles follow directly from **Amdahl's Law**?",
        options: [
          "**Make the common case fast**: optimizing a rare `5%` instruction yields at most `5.26%` (`1/0.95`) total speedup even if reduced to `0 ns`",
          "Serial bottlenecks (`single-threaded locks, disk syncs`) strictly cap multi-core scaling",
          "Improving `90%` of runtime by `10x` yields more speedup (`~5.26x`) than making the remaining `10%` infinitely fast (`1.11x`)",
          "If `f = 0.2`, infinite optimization gives `5x` total speedup"
        ],
        answer: [0, 1, 2],
        explanation: "If `f = 0.2` (`80%` unenhanced), max speedup is `1 / 0.8 = 1.25x` (`NOT 5x`!). Options A, B, C reflect Amdahl's Law accurately."
      },
      {
        id: "coa-s19-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Execution Time Comparison Between Two Machines",
        syllabusTopic: "Machine Comparison",
        question: "Both Machine M1 and M2 run the exact same program (`IC = 5 * 10^8` instructions). M1 runs at `2.0 GHz` with `CPI = 1.2`; M2 runs at `3.0 GHz` with `CPI = 1.5`. Compute `10 * (T_1 / T_2)` (`where T_1, T_2 are execution times`).",
        answer: 12,
        explanation: "`T_1 = (5e8 * 1.2) / 2e9 = 0.30 s`. `T_2 = (5e8 * 1.5) / 3e9 = 0.25 s`. M2 is faster by `0.30 / 0.25 = 1.2x` (`1.2 * 10 = 12`)."
      },
      {
        id: "coa-s19-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Performance · Speedup Percentage Reduction Mapping",
        syllabusTopic: "Speedup Definitions",
        question: "If Machine X runs a benchmark in `40 seconds` and Machine Y runs the exact same benchmark in `50 seconds`, X is faster than Y by what percentage (`and Speedup = 50 / 40`)?",
        options: [
          "`20%` (`1.25x` speedup)",
          "**`25%` faster** (`Speedup = 50 / 40 = 1.25 -> 25% higher throughput/faster`)",
          "`10%` faster",
          "`80%` faster"
        ],
        answer: 1,
        explanation: "Standard Patterson-Hennessy definition: `'X is n% faster than Y'` means `Perf_X / Perf_Y = Time_Y / Time_X = 50 / 40 = 1.25` -> **`25%` faster**."
      },
      {
        id: "coa-s19-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Gustafson's Scaled Speedup Formula",
        syllabusTopic: "Gustafson's Law",
        question: "An application spends `10%` (`alpha = 0.10`) of its parallelized runtime in sequential overhead on **`N = 21` processors**. According to **Gustafson's Law** (`Scaled Speedup = N - alpha * (N - 1)`), what is the scaled speedup?",
        answer: 19,
        explanation: "`Gustafson = 21 - 0.10 * (21 - 1) = 21 - 0.10 * 20 = 21 - 2 = 19`."
      },
      {
        id: "coa-s19-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Performance · Synthetic Benchmarks (Dhrystone/Whetstone) Pitfall",
        syllabusTopic: "Benchmark Suites",
        question: "Why did **SPEC** replace older synthetic tiny benchmarks (`Dhrystone, Whetstone`) for serious processor evaluation?",
        options: [
          "Synthetic tiny loops **fit entirely inside L1 cache** and compilers could optimize away dead benchmark loops unrealistically, hiding real memory-hierarchy and branch bottlenecks",
          "SPEC benchmarks run only on calculators",
          "Dhrystone cannot use integers",
          "SPEC ignores execution time"
        ],
        answer: 0,
        explanation: "Real application suites (`SPEC CPU`) stress realistic instruction mixes, multi-megabyte working sets, L2/L3/DRAM traffic, and complex control flow."
      },
      {
        id: "coa-s19-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Performance · Hardware FPU vs Software Emulation Amdahl",
        syllabusTopic: "Hardware/Software Tradeoff",
        question: "A program spends `90%` (`0.90`) of its runtime emulating floating-point math in software, taking `100 s` total (`90 s FP + 10 s Int`). Hardware FPU executes FP **`30x` faster** (`90 / 30 = 3 s`). What is the **new total execution time** (in `seconds`)?",
        answer: 13,
        explanation: "`New Time = 10 s (Int) + 90 / 30 s (FP) = 10 + 3 = 13 seconds` (`7.69x` overall speedup!)."
      }
    ]
  },

  // =========================================================================
  // SET 20: Full COA GATE Mock Test (All 7 Modules)
  // =========================================================================
  {
    setIndex: 19,
    title: "Set 20: Full COA GATE Mock Test (All 7 Modules)",
    subtitle: "Comprehensive 20-question GATE-standard COA capstone mixing CPU Organization, Addressing & Expanding Opcodes, Booth & IEEE 754, Microprogramming, Pipelining & Hazards, Caches, Virtual Memory, DMA & Amdahl's Law.",
    checklist: [
      "Complete mastery of GATE Subject 3 Modules 1–7 (COA)",
      "Zero unit errors on Byte vs Word addressing, Tag bits, Stall counts & Amdahl's Law",
      "Clean Endianness, Booth, Floating-Point & TLB+Cache EMAT fluency",
    ],
    traps: [
      "Always verify **Byte-addressable vs Word-addressable**, **Hierarchical Miss Penalty vs Parallel Memory Time**, and **Local vs Global L2 Miss Rate** on GATE COA questions!",
      "In pipelining, check explicitly whether **forwarding** is enabled (`Load-Use still costs 1 stall!`) and in which stage **branches resolve** (`penalty = stage - 1`!).",
    ],
    questions: [
      {
        id: "coa-s20-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Set-Associative Cache Metadata Total Bits",
        syllabusTopic: "Cache Tag & Metadata",
        question: "A `32`-bit byte-addressable CPU uses a **`64 KB`, `4`-way Set-Associative** Write-Back cache with `64`-byte blocks (`1024` lines = `256` sets). Each block stores `1` Valid bit, `1` Dirty bit, and its `Tag` bits. How many **kilobits** (`1 Kbit = 1024 bits`) of total metadata (`Valid + Dirty + Tag`) exist?",
        answer: 20,
        explanation: "`Offset = 6`; `1024` lines / `4` ways = `256` sets (`Index = 8`); `Tag = 32 - 8 - 6 = 18` bits. Metadata per line = `1 + 1 + 18 = 20` bits. Total across `1024` lines = `1024 * 20 / 1024 = 20 Kbits`."
      },
      {
        id: "coa-s20-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock · Little-Endian Word Reading",
        syllabusTopic: "Endianness",
        question: "`0x12345678` is written as a `32`-bit word at `0x1000` on a **Little-Endian** CPU. What byte sits at `0x1003`?",
        options: [
          "`0x78`",
          "`0x56`",
          "`0x34`",
          "**`0x12`**"
        ],
        answer: 3,
        explanation: "Little-Endian stores `0x78` (`1000`), `0x56` (`1001`), `0x34` (`1002`), and MSB **`0x12`** at highest address `0x1003`."
      },
      {
        id: "coa-s20-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Expanding Opcode Capacity",
        syllabusTopic: "Instruction Encoding",
        question: "A `16`-bit ISA uses `5`-bit register addresses (`2` registers in `2`-address format, leaving `6` opcode bits = `64` prefixes). If `60` two-address instructions exist, how many **`1`-address instructions** can also be encoded (`assuming 0 zero-address instructions`)?",
        answer: 128,
        explanation: "`(64 - 60) = 4` free prefixes × `2^5 = 32` combinations over unused register field = `4 * 32 = 128` one-address instructions."
      },
      {
        id: "coa-s20-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock · PC-Relative Addressing EA Calculation",
        syllabusTopic: "Addressing Modes",
        question: "A `4`-byte branch instruction sits at `0x2000` with signed byte displacement `-16`. When taken, what hex address does `PC` jump to?",
        options: [
          "`0x1FF0`",
          "**`0x1FF4`** (`PC_next = 0x2004; 0x2004 - 16 = 0x1FF4`)",
          "`0x2014`",
          "`0x1FF8`"
        ],
        answer: 1,
        explanation: "After fetch, `PC = 0x2004`. Adding `-16` (`-0x10`) produces `0x2004 - 0x10 = 0x1FF4`."
      },
      {
        id: "coa-s20-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Pipeline Speedup & Cycle Count Combined",
        syllabusTopic: "Pipelining Execution",
        question: "A `5`-stage pipeline **WITH full forwarding** (`base CPI = 1`) executes `20` instructions containing `3` Load-Use hazards (`1` stall each) and `2` mispredicted branches resolved in `EX` (`2` flush stalls each). How many **total clock cycles** elapse from `I_1` entering `IF` until `I_20` finishes `WB` (`k + N - 1 + stalls`)?",
        answer: 31,
        explanation: "Base pipeline cycles = `5 + 20 - 1 = 24`. Load-Use stalls = `3 * 1 = 3`. Branch flushes = `2 * 2 = 4`. Total cycles = `24 + 3 + 4 = 31`."
      },
      {
        id: "coa-s20-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mock · Comprehensive COA Core Concepts",
        syllabusTopic: "Architecture Synthesis",
        question: "Which COA statements are **TRUE**?",
        options: [
          "Belady's Anomaly occurs in **FIFO** page/cache replacement, NEVER in **LRU**",
          "`WAR` and `WAW` are **name dependences** eliminated by Register Renaming",
          "**DMA** steals memory bus cycles rather than interrupting the CPU on every single byte",
          "**Write-Through** caches require a `Dirty` bit on each cache block"
        ],
        answer: [0, 1, 2],
        explanation: "Write-Through keeps RAM continuously up to date (`0` Dirty bits); FIFO can exhibit Belady's Anomaly (`LRU cannot`), renaming kills WAR/WAW, and DMA offloads block transfers."
      },
      {
        id: "coa-s20-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock · Booth Multiplication Arithmetic Ops Check",
        syllabusTopic: "Booth's Algorithm",
        question: "In standard `8`-bit Booth multiplication, which `8`-bit signed multiplier needs the **FEWEST (`1` single `SUB`)** arithmetic additions/subtractions?",
        options: [
          "`0101 0101` (`+85`)",
          "**`1111 1111`** (`-1`)",
          "`0011 0011` (`+51`)",
          "`1010 1010` (`-86`)"
        ],
        answer: 1,
        explanation: "`1111 1111[0]` has only ONE transition `(1, 0)` at LSB, needing just `1` subtraction + `8` arithmetic shifts (`whereas 0101 0101 needs 8 ops!`)."
      },
      {
        id: "coa-s20-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · IEEE 754 Single Precision Decode",
        syllabusTopic: "IEEE 754",
        question: "What decimal value is represented by IEEE 754 single-precision word `0x41600000`?",
        answer: 14,
        explanation: "`0x41600000 = 0 10000010 11000...`: Sign `+`, `E = 130` (`true exp = 3`), Mantissa `1.11_2 = 1.75`. Value = `1.75 * 8 = 14`."
      },
      {
        id: "coa-s20-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock · Horizontal vs Vertical Control ROM Choice",
        syllabusTopic: "Control Unit Design",
        question: "A horizontal microinstruction uses `48` unencoded bits for `48` signals. Grouping those `48` signals into `6` mutually exclusive sets of `8` signals each (`no idle code needed`) converts it to Vertical format reducing the control-signal field from `48` bits down to:",
        options: [
          "`6` bits",
          "**`18` bits** (`6 * log2(8) = 18`)",
          "`24` bits",
          "`12` bits"
        ],
        answer: 1,
        explanation: "Each group of `8` mutually exclusive signals encodes in `log2(8) = 3` bits -> `6 * 3 = 18` bits."
      },
      {
        id: "coa-s20-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Two-Level L1/L2 Cache + TLB EMAT",
        syllabusTopic: "EMAT Integrated",
        question: "An L1 cache has `t_L1 = 2 ns` (`miss rate 10%`), L2 cache has `t_L2 = 12 ns` (`local miss rate 25%`), and Main RAM access is `80 ns` (`no TLB overhead assumed here`). Compute `10 * EMAT` (`e.g. if EMAT = 5.2, enter 52`).",
        answer: 52,
        explanation: "`EMAT = 2 + 0.10 * (12 + 0.25 * 80) = 2 + 0.10 * (12 + 20) = 2 + 3.2 = 5.2 ns`. Multiplying by `10` gives `52`."
      },
      {
        id: "coa-s20-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock · Amdahl's Law Maximum Fraction Bound",
        syllabusTopic: "Amdahl's Law",
        question: "You want to achieve an overall speedup of **`4x`** by improving ONLY one subsystem representing fraction `f` of original execution time. Even with infinite (`oo`) speedup of that subsystem, `f` MUST be at least:",
        options: [
          "`25%`",
          "`50%`",
          "**`75%`** (`since 1 / (1 - f) >= 4 => 1 - f <= 0.25 => f >= 0.75`)",
          "`90%`"
        ],
        answer: 2,
        explanation: "By Amdahl's limit `1 / (1 - f) >= 4 => 1 - f <= 0.25 => f >= 75%`."
      },
      {
        id: "coa-s20-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · RAM Chip Expansion Total Chips",
        syllabusTopic: "Memory Expansion",
        question: "How many **`16K x 4`-bit** memory chips are required to assemble a **`128K x 16`-bit** RAM module?",
        answer: 32,
        explanation: "`(128K / 16K) * (16 / 4) = 8 * 4 = 32` chips."
      },
      {
        id: "coa-s20-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock · Pipeline Structural Hazard Resolution",
        syllabusTopic: "Pipeline Hazards",
        question: "Split L1 Instruction (`L1-I`) and L1 Data (`L1-D`) caches eliminate which classic hazard in a `5`-stage RISC pipeline?",
        options: [
          "Data `RAW` hazard",
          "**Structural Hazard between `IF` and `MEM` stages**",
          "Control branch misprediction hazard",
          "`WAW` hazard"
        ],
        answer: 1,
        explanation: "Concurrent `IF` instruction reads and `MEM` data reads/writes collide on a unified L1 port unless split into separate `L1-I` and `L1-D` ports."
      },
      {
        id: "coa-s20-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · `2`-Way Set-Associative LRU Hit Count",
        syllabusTopic: "Cache Trace",
        question: "An initially empty **`4`-block, `2`-way Set-Associative** cache (`2` sets: `Set = Block mod 2`, `2` ways per set, **LRU**) sees block trace `[0, 2, 4, 0, 2, 1, 3, 1]`. How many **cache MISSES** occur?",
        answer: 7,
        explanation: "Set 0 (`even`: `0,2,4,0,2`): all `5` conflict and miss (`0` hits!). Set 1 (`odd`: `1,3,1`): `1`(M), `3`(M), `1`(HIT) -> `2` misses, `1` hit. Total misses = `5 + 2 = 7`."
      },
      {
        id: "coa-s20-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mock · Pipeline Latch Overhead & Throughput Synthesis",
        syllabusTopic: "Pipeline Calculations",
        question: "A combinational datapath of `40 ns` is split evenly into `5` stages of `8 ns` each, with `2 ns` inter-stage register delay per stage (`T_pipe = 10 ns`). Which statements are **TRUE**?",
        options: [
          "Steady-state throughput improves by **`4x`** (`100 MHz` vs `25 MHz`)",
          "Single-instruction completion time (`1` instruction latency) increases from `40 ns` to `50 ns`",
          "Speedup on `N = 4` independent instructions equals `160 / (8 * 10) = 2x` (`(5 + 4 - 1)*10 = 80 ns`)",
          "Asymptotic speedup approaches `5x`"
        ],
        answer: [0, 1, 2],
        explanation: "Because latch overhead forces `T_pipe = 8 + 2 = 10 ns`, asymptotic speedup is `40 / 10 = 4x` (strictly `< 5x`!). Options A, B (`5 * 10 = 50 ns`), and C (`(5+4-1)*10 = 80 ns` vs `4*40 = 160 ns`) are all exact."
      },
      {
        id: "coa-s20-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Cycle-Stealing DMA Stolen Fraction",
        syllabusTopic: "DMA Overhead",
        question: "A network card DMA writes `64`-bit (`8`-byte) words to RAM at `40 MB/s` (`5 * 10^6` words/s) over a memory bus where each `8`-byte write consumes `20 ns`. What **percentage (`0..100`)** of CPU memory cycles is stolen by DMA?",
        answer: 10,
        explanation: "`5 * 10^6 transfers/s * 20 * 10^(-9) s = 0.10 = 10%`."
      },
      {
        id: "coa-s20-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mock · Virtual Memory TLB Hit + Cache Hit Order",
        syllabusTopic: "Address Translation & Cache",
        question: "In a **PIPT** (Physically Indexed, Physically Tagged) L1 cache, what happens BEFORE the physical tag comparison can conclude?",
        options: [
          "Disk sector fetch",
          "Virtual Page Number (`VPN`) MUST first translate to Physical Frame Number (`PFN`) via the **TLB** (or Page Table walk on TLB miss)",
          "Instruction Register overwrites `MAR`",
          "L2 sends back-invalidation unconditionally"
        ],
        answer: 1,
        explanation: "PIPT caches require physical addresses for both indexing and tag comparison, placing TLB lookup sequentially ahead of cache indexing (`unless VIPT overlaps TLB with L1 index!`)."
      },
      {
        id: "coa-s20-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Inverted vs Traditional Page Table Entries",
        syllabusTopic: "Virtual Memory Tables",
        question: "A system has `32`-bit virtual addresses, `30`-bit physical addresses (`1 GB` RAM), and `4 KB` (`2^12`) pages. What is the ratio `(entries in ONE process's single-level traditional Page Table) / (entries in the global Inverted Page Table)` (`2^20 / 2^18`)?",
        answer: 4,
        explanation: "Traditional PT has `2^32 / 2^12 = 2^20` entries; Inverted PT has `2^30 / 2^12 = 2^18` entries. Ratio = `2^20 / 2^18 = 4`."
      },
      {
        id: "coa-s20-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mock · Branch Prediction 2-Bit Saturation Benefit",
        syllabusTopic: "Branch Prediction",
        question: "Unlike a `1`-bit BHT predictor, a **`2`-bit saturating counter** (`00, 01, 10, 11`) changes its predicted direction ONLY after:",
        options: [
          "`1` misprediction",
          "**`2` consecutive mispredictions** (starting from a Strongly Predicted state `11` or `00`)",
          "`4` consecutive mispredictions",
          "Every `ADD` instruction"
        ],
        answer: 1,
        explanation: "From Strongly Taken (`11`), one `NT` moves to Weakly Taken (`10`, still predicting Taken!), requiring a second consecutive `NT` to flip to Weakly Not-Taken (`01`)."
      },
      {
        id: "coa-s20-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock · Iron Law Final CPU Performance",
        syllabusTopic: "CPU Execution Time",
        question: "A benchmark executes `2 * 10^9` instructions on a `2.5 GHz` (`2.5 * 10^9` Hz) CPU with `CPI = 1.5`. What is the exact CPU execution time in **milliseconds** (`ms`)?",
        answer: 1200,
        explanation: "`Time = (2 * 10^9 * 1.5) / (2.5 * 10^9) = 3.0 / 2.5 = 1.2 s = 1200 ms`."
      }
    ]
  }
];
